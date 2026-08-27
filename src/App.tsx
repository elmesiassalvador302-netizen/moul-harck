import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Bot,
  Volume2,
  VolumeX,
  Sparkles,
  BookOpen,
  HelpCircle,
  RotateCcw,
  Zap,
  Terminal,
  Layers,
  Award,
  BookA
} from 'lucide-react';
import { DiagnosisTreePlayer } from './components/DiagnosisTreePlayer';
import { DiagnosisResultView } from './components/DiagnosisResultView';
import { ThreatCatalogView } from './components/ThreatCatalogView';
import { InteractiveQuizView } from './components/InteractiveQuizView';
import { PracticeConsoleView } from './components/PracticeConsoleView';
import { DictionaryView } from './components/DictionaryView';
import { AiConsultantModal } from './components/AiConsultantModal';
import { ThreatSolution, QuestionHistoryItem } from './types';
import { toggleMute, getMuteState, playSound } from './utils/audioFx';

export default function App() {
  const [activeTab, setActiveTab] = useState<'diagnostico' | 'catalogo' | 'desafio' | 'practica' | 'diccionario'>('diagnostico');
  const [diagnosedThreat, setDiagnosedThreat] = useState<ThreatSolution | null>(null);
  const [diagnosisHistory, setDiagnosisHistory] = useState<QuestionHistoryItem[]>([]);
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [aiContext, setAiContext] = useState<string>('');
  const [isMuted, setIsMuted] = useState<boolean>(getMuteState());

  const handleDiagnosisComplete = (threat: ThreatSolution, history: QuestionHistoryItem[]) => {
    setDiagnosedThreat(threat);
    setDiagnosisHistory(history);
    setActiveTab('diagnostico');
  };

  const handleRestartDiagnosis = () => {
    setDiagnosedThreat(null);
    setDiagnosisHistory([]);
  };

  const handleOpenAiWithContext = (context: string) => {
    setAiContext(context);
    setIsAiModalOpen(true);
  };

  const handleToggleSound = () => {
    const muted = toggleMute();
    setIsMuted(muted);
    if (!muted) playSound('click');
  };

  const handleSelectThreatFromCatalogOrQuiz = (threat: ThreatSolution) => {
    setDiagnosedThreat(threat);
    setDiagnosisHistory([]);
    setActiveTab('diagnostico');
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      {/* Background Cyber Glow Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25" />
      </div>

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <div
            onClick={() => {
              playSound('click');
              handleRestartDiagnosis();
              setActiveTab('diagnostico');
            }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 p-0.5 shadow-lg shadow-indigo-950/50 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <span className="text-xl">🤖</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-tight bg-gradient-to-r from-white via-indigo-200 to-cyan-400 bg-clip-text text-transparent">
                  Akinator de Ciberseguridad
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono font-bold bg-indigo-950 text-cyan-300 border border-indigo-500/30 px-2 py-0.5 rounded-full">
                  v2.5 Forense
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono hidden sm:block">
                Diagnóstico inteligente de amenazas & soluciones en 4 niveles
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* AI Assistant Button */}
            <button
              onClick={() => {
                playSound('click');
                handleOpenAiWithContext('');
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-purple-200 bg-purple-950/60 hover:bg-purple-900/60 border border-purple-500/40 shadow-sm transition-all cursor-pointer"
            >
              <Bot className="w-4 h-4 text-purple-400" />
              <span className="hidden md:inline">Perito IA</span>
            </button>

            {/* Audio Toggle */}
            <button
              onClick={handleToggleSound}
              className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors cursor-pointer"
              title={isMuted ? 'Activar sonido' : 'Silenciar sonido'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>
          </div>
        </div>

        {/* Sub Navigation Bar Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 border-t border-slate-800/50 py-1.5 overflow-x-auto text-xs">
          <button
            onClick={() => {
              playSound('click');
              setActiveTab('diagnostico');
            }}
            className={`px-3.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'diagnostico'
                ? 'bg-indigo-600/90 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <span>🧞‍♂️</span>
            <span>Diagnóstico Activo</span>
          </button>

          <button
            onClick={() => {
              playSound('click');
              setActiveTab('catalogo');
            }}
            className={`px-3.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'catalogo'
                ? 'bg-indigo-600/90 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span>Matriz de Amenazas & Soluciones</span>
          </button>

          <button
            onClick={() => {
              playSound('click');
              setActiveTab('desafio');
            }}
            className={`px-3.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'desafio'
                ? 'bg-indigo-600/90 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Modo Desafío (Quiz)</span>
          </button>
          <button
            onClick={() => {
              playSound('click');
              setActiveTab('practica');
            }}
            className={`px-3.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'practica'
                ? 'bg-indigo-600/90 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span>Laboratorio de Práctica</span>
          </button>
          <button
            onClick={() => {
              playSound('click');
              setActiveTab('diccionario');
            }}
            className={`px-3.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'diccionario'
                ? 'bg-indigo-600/90 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <BookA className="w-3.5 h-3.5 text-blue-400" />
            <span>Diccionario (A-Z)</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'diagnostico' && (
            <motion.div
              key={diagnosedThreat ? `result-${diagnosedThreat.id}` : 'tree-player'}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {diagnosedThreat ? (
                <DiagnosisResultView
                  threat={diagnosedThreat}
                  history={diagnosisHistory}
                  onRestart={handleRestartDiagnosis}
                  onOpenAiConsult={handleOpenAiWithContext}
                />
              ) : (
                <DiagnosisTreePlayer
                  onDiagnosisComplete={handleDiagnosisComplete}
                  onCustomAiConsult={handleOpenAiWithContext}
                />
              )}
            </motion.div>
          )}

          {activeTab === 'catalogo' && (
            <motion.div
              key="catalogo"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <ThreatCatalogView onSelectThreat={handleSelectThreatFromCatalogOrQuiz} />
            </motion.div>
          )}

          {activeTab === 'desafio' && (
            <motion.div
              key="desafio"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <InteractiveQuizView onSelectThreat={handleSelectThreatFromCatalogOrQuiz} />
            </motion.div>
          )}
          {activeTab === 'practica' && (
            <motion.div
              key="practica"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <PracticeConsoleView />
            </motion.div>
          )}

          {activeTab === 'diccionario' && (
            <motion.div
              key="diccionario"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <DictionaryView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-800/80 bg-slate-950/60 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Akinator Informático — Diagnóstico de Ciberseguridad & Remediación Técnica</span>
          <div className="flex items-center gap-4 text-slate-400">
            <span>🟢 Fácil</span>
            <span>🟡 Intermedio</span>
            <span>🔴 Difícil</span>
            <span>💀 Experto</span>
          </div>
        </div>
      </footer>

      {/* AI Consultant Modal */}
      <AiConsultantModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        initialContext={aiContext}
      />
    </div>
  );
}
