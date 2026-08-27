import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, HelpCircle, ArrowLeft, RotateCcw, Sparkles, Shield, Cpu, Terminal, HelpCircle as QuestionIcon } from 'lucide-react';
import { DECISION_TREE } from '../data/decisionTreeData';
import { THREAT_SOLUTIONS } from '../data/threatsData';
import { GenieAvatar, GenieMood } from './GenieAvatar';
import { QuestionHistoryItem, ThreatSolution } from '../types';
import { playSound } from '../utils/audioFx';

interface DiagnosisTreePlayerProps {
  onDiagnosisComplete: (threat: ThreatSolution, history: QuestionHistoryItem[]) => void;
  onCustomAiConsult: (symptoms: string) => void;
}

export const DiagnosisTreePlayer: React.FC<DiagnosisTreePlayerProps> = ({
  onDiagnosisComplete,
  onCustomAiConsult
}) => {
  const [currentNodeId, setCurrentNodeId] = useState<string>('inicio');
  const [history, setHistory] = useState<QuestionHistoryItem[]>([]);
  const [genieMood, setGenieMood] = useState<GenieMood>('idle');
  const [speechText, setSpeechText] = useState<string>(
    'Piensa en el síntoma o problema de tu equipo. ¡Descubriré qué ocurre y te daré la solución exacta!'
  );
  const [confidence, setConfidence] = useState<number>(30);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  const currentNode = DECISION_TREE[currentNodeId];

  // Speech bubbles pool for immersion
  const thinkingPhrases = [
    'Hmm... cruzando registros con bases de datos de vulnerabilidades CVE...',
    'Analizando patrones de tráfico, persistencia y firmas de ataque...',
    'Descartando falsos positivos en el registro del sistema...',
    'Calculando probabilidad de vector de compromiso...'
  ];

  const handleAnswer = (answerType: 'si' | 'no' | 'probablemente' | 'noSe', answerLabel: string) => {
    if (!currentNode || isAnalyzing) return;

    playSound('step');
    setIsAnalyzing(true);
    setGenieMood('thinking');
    const randomPhrase = thinkingPhrases[Math.floor(Math.random() * thinkingPhrases.length)];
    setSpeechText(randomPhrase);

    // Determine target node or outcome
    let target = currentNode[answerType] || currentNode.si;
    if (!target && answerType === 'probablemente') target = currentNode.si;
    if (!target && answerType === 'noSe') target = currentNode.no;

    const newHistoryItem: QuestionHistoryItem = {
      nodeId: currentNodeId,
      question: currentNode.pregunta,
      answerText: answerLabel,
      targetId: target
    };

    const nextHistory = [...history, newHistoryItem];
    setHistory(nextHistory);

    // Calculate dynamic confidence
    const stepCount = nextHistory.length;
    const newConf = Math.min(96, 30 + stepCount * 22);
    setConfidence(newConf);

    setTimeout(() => {
      setIsAnalyzing(false);

      if (DECISION_TREE[target]) {
        // Continue down the tree
        setCurrentNodeId(target);
        setGenieMood('idle');
        setSpeechText('Entendido. Ahora dime lo siguiente:');
      } else if (THREAT_SOLUTIONS[target]) {
        // Solution reached!
        playSound('eureka');
        setGenieMood('eureka');
        setConfidence(99);
        setSpeechText('¡Eureka! He descubierto con precisión el diagnóstico de tu equipo.');
        setTimeout(() => {
          onDiagnosisComplete(THREAT_SOLUTIONS[target], nextHistory);
        }, 600);
      } else {
        // Fallback to common virus if node missing
        onDiagnosisComplete(THREAT_SOLUTIONS['virusComun'], nextHistory);
      }
    }, 450);
  };

  const handleGoBack = () => {
    if (history.length === 0 || isAnalyzing) return;
    playSound('back');
    const lastItem = history[history.length - 1];
    const prevHistory = history.slice(0, -1);
    setHistory(prevHistory);
    setCurrentNodeId(lastItem.nodeId);
    setConfidence(Math.max(30, 30 + prevHistory.length * 20));
    setGenieMood('idle');
    setSpeechText('Retrocediendo un paso en la matriz de decisión.');
  };

  const handleReset = () => {
    playSound('back');
    setCurrentNodeId('inicio');
    setHistory([]);
    setConfidence(30);
    setGenieMood('idle');
    setSpeechText('¡Comencemos de nuevo! Piensa en el síntoma principal de tu dispositivo.');
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      {/* Top Genie Animation */}
      <div className="mb-6 w-full flex justify-center">
        <GenieAvatar
          mood={genieMood}
          confidenceScore={confidence}
          speechBubbleText={speechText}
          size="md"
        />
      </div>

      {/* Progress & Breadcrumbs bar */}
      <div className="w-full bg-slate-900/80 border border-slate-800 rounded-xl p-3 mb-6 shadow-lg backdrop-blur-md">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2 font-mono">
          <span className="flex items-center gap-1.5 text-cyan-400">
            <Terminal className="w-3.5 h-3.5" />
            Pregunta #{history.length + 1}
          </span>
          <span className="text-slate-400">
            {currentNode?.categoriaSugerida || 'Diagnóstico Activo'}
          </span>
          <span className="text-indigo-400 font-semibold">{confidence}% Deducción</span>
        </div>

        {/* Progress Line */}
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${confidence}%` }}
            transition={{ duration: 0.4 }}
            className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 rounded-full shadow-[0_0_10px_rgba(56,189,248,0.5)]"
          />
        </div>
      </div>

      {/* Main Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentNodeId}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          className="w-full bg-gradient-to-b from-slate-900/95 via-indigo-950/30 to-slate-900/95 border border-indigo-500/30 rounded-2xl p-6 md:p-8 shadow-2xl shadow-indigo-950/50 backdrop-blur-xl relative overflow-hidden"
        >
          {/* Subtle Cyber Corner Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400/60 rounded-tl-xl pointer-events-none" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400/60 rounded-tr-xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400/60 rounded-bl-xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400/60 rounded-br-xl pointer-events-none" />

          {/* Question Text */}
          <div className="text-center mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-slate-100 leading-relaxed font-sans tracking-tight">
              {currentNode?.pregunta}
            </h2>

            {/* Hint toggler */}
            {currentNode?.pista && (
              <div className="mt-4">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors bg-cyan-950/50 border border-cyan-800/40 px-3 py-1 rounded-full cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {showHint ? 'Ocultar pista' : '¿No entiendes la pregunta? Ver pista'}
                </button>

                {showHint && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-xs text-cyan-200/80 bg-slate-950/80 border border-cyan-900/50 p-2.5 rounded-lg mt-2.5 max-w-lg mx-auto"
                  >
                    💡 <strong className="text-cyan-300">Pista forense:</strong> {currentNode.pista}
                  </motion.p>
                )}
              </div>
            )}
          </div>

          {/* Interactive Response Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
            {/* SÍ */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isAnalyzing}
              onClick={() => handleAnswer('si', 'Sí')}
              className="flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 border border-emerald-400/40 shadow-lg shadow-emerald-950/40 cursor-pointer transition-all disabled:opacity-50"
            >
              <Check className="w-5 h-5 stroke-[2.5]" />
              <span className="text-base tracking-wide">Sí</span>
              <kbd className="hidden sm:inline-block ml-auto text-[10px] bg-emerald-950/60 border border-emerald-400/30 px-1.5 py-0.5 rounded text-emerald-200">1</kbd>
            </motion.button>

            {/* NO */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isAnalyzing}
              onClick={() => handleAnswer('no', 'No')}
              className="flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 border border-rose-400/40 shadow-lg shadow-rose-950/40 cursor-pointer transition-all disabled:opacity-50"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
              <span className="text-base tracking-wide">No</span>
              <kbd className="hidden sm:inline-block ml-auto text-[10px] bg-rose-950/60 border border-rose-400/30 px-1.5 py-0.5 rounded text-rose-200">2</kbd>
            </motion.button>

            {/* PROBABLEMENTE */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isAnalyzing}
              onClick={() => handleAnswer('probablemente', 'Probablemente')}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-amber-500/30 hover:border-amber-400/60 shadow-md cursor-pointer transition-all disabled:opacity-50 text-sm"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Probablemente / A veces</span>
            </motion.button>

            {/* NO SÉ / NO ESTOY SEGURO */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isAnalyzing}
              onClick={() => handleAnswer('noSe', 'No sé')}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-slate-300 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-slate-600 shadow-md cursor-pointer transition-all disabled:opacity-50 text-sm"
            >
              <HelpCircle className="w-4 h-4 text-slate-400" />
              <span>No estoy seguro / Omitir</span>
            </motion.button>
          </div>

          {/* Navigation Controls (Back / Restart) */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 text-xs">
            <button
              onClick={handleGoBack}
              disabled={history.length === 0 || isAnalyzing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Paso anterior</span>
            </button>

            <button
              onClick={handleReset}
              disabled={isAnalyzing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-rose-950/30 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Breadcrumbs of past answers */}
      {history.length > 0 && (
        <div className="w-full mt-6 bg-slate-950/40 border border-slate-900 rounded-xl p-3.5">
          <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2">
            Rastro de deducciones:
          </p>
          <div className="flex flex-wrap gap-2">
            {history.map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 text-[11px] bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1 rounded-md"
              >
                <span className="text-slate-500">P{idx + 1}:</span>
                <span
                  className={
                    item.answerText === 'Sí'
                      ? 'text-emerald-400 font-semibold'
                      : item.answerText === 'No'
                      ? 'text-rose-400 font-semibold'
                      : 'text-amber-400'
                  }
                >
                  {item.answerText}
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
