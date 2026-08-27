import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, CheckCircle, XCircle, Sparkles, RotateCcw, ArrowRight, ShieldAlert, Terminal } from 'lucide-react';
import { QUIZ_SCENARIOS } from '../data/decisionTreeData';
import { THREAT_SOLUTIONS } from '../data/threatsData';
import { ThreatSolution } from '../types';
import { playSound } from '../utils/audioFx';

interface InteractiveQuizViewProps {
  onSelectThreat: (threat: ThreatSolution) => void;
}

export const InteractiveQuizView: React.FC<InteractiveQuizViewProps> = ({ onSelectThreat }) => {
  const [currentScenarioIdx, setCurrentScenarioIdx] = useState<number>(0);
  const [selectedThreatId, setSelectedThreatId] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [answeredCount, setAnsweredCount] = useState<number>(0);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const scenario = QUIZ_SCENARIOS[currentScenarioIdx];
  const allThreats = Object.values(THREAT_SOLUTIONS);

  const handleSelectOption = (threatId: string) => {
    if (showExplanation) return;
    setSelectedThreatId(threatId);
    setShowExplanation(true);
    setAnsweredCount(prev => prev + 1);

    if (threatId === scenario.correctThreatId) {
      playSound('eureka');
      setScore(prev => prev + 100);
    } else {
      playSound('back');
    }
  };

  const handleNext = () => {
    playSound('step');
    setShowExplanation(false);
    setSelectedThreatId(null);
    if (currentScenarioIdx < QUIZ_SCENARIOS.length - 1) {
      setCurrentScenarioIdx(prev => prev + 1);
    } else {
      // Completed all
      setCurrentScenarioIdx(0);
    }
  };

  const handleRestart = () => {
    playSound('back');
    setCurrentScenarioIdx(0);
    setSelectedThreatId(null);
    setShowExplanation(false);
    setScore(0);
    setAnsweredCount(0);
  };

  const isCorrect = selectedThreatId === scenario.correctThreatId;

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Quiz Top Score Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 flex items-center justify-between shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-950/80 border border-amber-500/40 text-amber-300">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm md:text-base font-bold text-white">
              Modo Desafío: Casos Forenses
            </h2>
            <p className="text-xs text-slate-400">
              Caso {currentScenarioIdx + 1} de {QUIZ_SCENARIOS.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-[10px] uppercase font-mono text-slate-400">Puntaje</div>
            <div className="text-base md:text-lg font-bold text-amber-400 font-mono">
              {score} PTS
            </div>
          </div>
          <button
            onClick={handleRestart}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            title="Reiniciar Desafío"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Case Card */}
      <motion.div
        key={scenario.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900/95 border border-indigo-500/30 rounded-2xl p-6 md:p-8 shadow-2xl shadow-indigo-950/40 backdrop-blur-xl relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/80 border border-cyan-800/40 px-2.5 py-1 rounded-full">
            Dificultad: {scenario.difficulty}
          </span>
          <span className="text-xs text-slate-400 font-mono">
            {scenario.title}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 mb-5">
          <p className="text-sm md:text-base text-slate-200 leading-relaxed font-sans">
            "{scenario.scenario}"
          </p>
        </div>

        {/* Evidence Clues */}
        <div className="mb-6">
          <div className="text-xs font-mono uppercase text-slate-400 mb-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            Evidencias recolectadas en el equipo:
          </div>
          <div className="flex flex-wrap gap-2">
            {scenario.clues.map((clue, idx) => (
              <span
                key={idx}
                className="text-xs bg-slate-800/90 border border-slate-700 text-slate-300 px-3 py-1 rounded-lg"
              >
                🔍 {clue}
              </span>
            ))}
          </div>
        </div>

        {/* Threat Options */}
        <div className="space-y-2.5">
          <div className="text-xs font-mono uppercase text-slate-400 mb-1">
            Selecciona el diagnóstico forense correcto:
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {allThreats.slice(0, 6).map((threat) => {
              const isSelected = selectedThreatId === threat.id;
              const isTargetCorrect = threat.id === scenario.correctThreatId;

              let btnStyle = 'bg-slate-950/80 border-slate-800 text-slate-200 hover:border-indigo-400/60';

              if (showExplanation) {
                if (isTargetCorrect) {
                  btnStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-950/60 border-rose-500 text-rose-200';
                } else {
                  btnStyle = 'bg-slate-950/40 border-slate-900 text-slate-500 opacity-50';
                }
              }

              return (
                <button
                  key={threat.id}
                  disabled={showExplanation}
                  onClick={() => handleSelectOption(threat.id)}
                  className={`p-3.5 rounded-xl border text-left text-xs md:text-sm font-medium transition-all flex items-center justify-between cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span className="font-semibold">{threat.titulo}</span>
                  {showExplanation && isTargetCorrect && (
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  )}
                  {showExplanation && isSelected && !isTargetCorrect && (
                    <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Explanation & Next */}
        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 pt-5 border-t border-slate-800 space-y-4"
            >
              <div
                className={`p-4 rounded-xl border text-xs md:text-sm leading-relaxed ${
                  isCorrect
                    ? 'bg-emerald-950/30 border-emerald-800/50 text-emerald-200'
                    : 'bg-rose-950/30 border-rose-800/50 text-rose-200'
                }`}
              >
                <div className="font-bold mb-1 flex items-center gap-1.5">
                  {isCorrect ? '🎯 ¡Diagnóstico Acertado (+100 PTS)!' : '❌ Diagnóstico Incorrecto'}
                </div>
                <p>{scenario.explanation}</p>
              </div>

              <div className="flex items-center justify-between flex-wrap gap-3">
                <button
                  onClick={() => onSelectThreat(THREAT_SOLUTIONS[scenario.correctThreatId])}
                  className="text-xs text-cyan-400 hover:text-cyan-300 underline underline-offset-4 cursor-pointer"
                >
                  Ver plan de remediación en 4 niveles para este caso →
                </button>

                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-950/50 cursor-pointer ml-auto text-xs md:text-sm"
                >
                  <span>{currentScenarioIdx < QUIZ_SCENARIOS.length - 1 ? 'Siguiente Caso' : 'Finalizar y Repetir'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
