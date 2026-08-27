import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { jsPDF } from 'jspdf';
import {
  LockKeyhole,
  Bug,
  Eye,
  Cpu,
  ShieldAlert,
  PhoneCall,
  WifiOff,
  FileX,
  HardDrive,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  Download,
  Terminal,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Info,
  ChevronDown,
  ChevronUp,
  History
} from 'lucide-react';
import { ThreatSolution, RemediationStep, QuestionHistoryItem, DifficultyLevel } from '../types';
import { getCuratedCommandsForThreat, ShellEnvironment } from '../data/commandGenerator';
import { GenieAvatar } from './GenieAvatar';
import { playSound } from '../utils/audioFx';

interface DiagnosisResultViewProps {
  threat: ThreatSolution;
  history: QuestionHistoryItem[];
  onRestart: () => void;
  onOpenAiConsult: (threatContext: string) => void;
}

export const DiagnosisResultView: React.FC<DiagnosisResultViewProps> = ({
  threat,
  history,
  onRestart,
  onOpenAiConsult
}) => {
  const [activeTab, setActiveTab] = useState<DifficultyLevel | 'all'>('all');
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isConsoleExpanded, setIsConsoleExpanded] = useState(false);
  const [activeConsoleTab, setActiveConsoleTab] = useState<ShellEnvironment>('cmd_user');
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);

  // Trigger confetti celebration on load
  useEffect(() => {
    try {
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // safe fallback
    }
  }, []);

  const toggleStep = (stepId: string) => {
    playSound('click');
    setCompletedSteps(prev => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };

  const copyCommand = (text: string, id: string) => {
    playSound('copy');
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getThreatIcon = (iconName: string) => {
    switch (iconName) {
      case 'LockKeyhole': return <LockKeyhole className="w-8 h-8 text-rose-400" />;
      case 'Bug': return <Bug className="w-8 h-8 text-amber-400" />;
      case 'Eye': return <Eye className="w-8 h-8 text-purple-400" />;
      case 'Cpu': return <Cpu className="w-8 h-8 text-emerald-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-8 h-8 text-rose-400" />;
      case 'PhoneCall': return <PhoneCall className="w-8 h-8 text-amber-400" />;
      case 'WifiOff': return <WifiOff className="w-8 h-8 text-cyan-400" />;
      case 'FileX': return <FileX className="w-8 h-8 text-indigo-400" />;
      default: return <HardDrive className="w-8 h-8 text-slate-400" />;
    }
  };

  const getSeverityBadge = (severidad: string) => {
    switch (severidad) {
      case 'Crítico':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-950/80 text-rose-300 border border-rose-600/50 flex items-center gap-1.5"><Flame className="w-3.5 h-3.5 text-rose-400" /> Riesgo Crítico</span>;
      case 'Alto':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-950/80 text-amber-300 border border-amber-600/50 flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Riesgo Alto</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-950/80 text-blue-300 border border-blue-600/50 flex items-center gap-1.5"><Info className="w-3.5 h-3.5 text-blue-400" /> Riesgo Moderado</span>;
    }
  };

  // Download PDF remediation report
  const downloadReport = () => {
    playSound('copy');
    const doc = new jsPDF();
    
    let yPos = 20;
    const lineHeight = 7;
    const margin = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    const maxLineWidth = pageWidth - 2 * margin;

    // Helper to add text and manage page breaks
    const checkPageBreak = (neededHeight: number) => {
      if (yPos + neededHeight > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        yPos = margin;
      }
    };

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Informe de Diagnostico Forense", margin, yPos);
    yPos += lineHeight * 2;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(`Fecha: ${new Date().toLocaleString()}`, margin, yPos);
    yPos += lineHeight * 2;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Diagnostico", margin, yPos);
    yPos += lineHeight;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Amenaza Detectada: ${threat.titulo}`, margin, yPos);
    yPos += lineHeight;
    doc.text(`Categoria: ${threat.categoria}`, margin, yPos);
    yPos += lineHeight;
    doc.text(`Nivel de Severidad: ${threat.severidad}`, margin, yPos);
    yPos += lineHeight * 2;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Descripcion", margin, yPos);
    yPos += lineHeight;
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const descLines = doc.splitTextToSize(threat.descripcion, maxLineWidth);
    checkPageBreak(descLines.length * lineHeight);
    doc.text(descLines, margin, yPos);
    yPos += descLines.length * lineHeight + lineHeight;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    checkPageBreak(lineHeight * 2);
    doc.text("Vector de Infeccion", margin, yPos);
    yPos += lineHeight;
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const vectorLines = doc.splitTextToSize(threat.vectorInfeccion, maxLineWidth);
    checkPageBreak(vectorLines.length * lineHeight);
    doc.text(vectorLines, margin, yPos);
    yPos += vectorLines.length * lineHeight + lineHeight;

    checkPageBreak(lineHeight * 2);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Sintomas Clave", margin, yPos);
    yPos += lineHeight;
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    threat.sintomasClave.forEach(s => {
      const sLines = doc.splitTextToSize(`- ${s}`, maxLineWidth);
      checkPageBreak(sLines.length * lineHeight);
      doc.text(sLines, margin, yPos);
      yPos += sLines.length * lineHeight;
    });
    yPos += lineHeight;

    if (history && history.length > 0) {
      checkPageBreak(lineHeight * 2);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text("Historial de Diagnostico (Pasos Tomados)", margin, yPos);
      yPos += lineHeight;
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      
      history.forEach((item, index) => {
        const qLines = doc.splitTextToSize(`${index + 1}. Pregunta: ${item.question}`, maxLineWidth);
        checkPageBreak(qLines.length * lineHeight);
        doc.text(qLines, margin, yPos);
        yPos += qLines.length * lineHeight;
        
        const aLines = doc.splitTextToSize(`   Respuesta: ${item.answerText}`, maxLineWidth);
        checkPageBreak(aLines.length * lineHeight);
        doc.text(aLines, margin, yPos);
        yPos += aLines.length * lineHeight + 2;
      });
      yPos += lineHeight;
    }

    const renderLevel = (title: string, steps: RemediationStep[]) => {
      if (steps.length === 0) return;
      checkPageBreak(lineHeight * 2);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text(title, margin, yPos);
      yPos += lineHeight;
      
      doc.setFontSize(10);
      steps.forEach((s, i) => {
        const stepTitle = `${i + 1}. ${s.title}:`;
        const stepDescLines = doc.splitTextToSize(s.description, maxLineWidth - 10);
        
        checkPageBreak(lineHeight * (2 + stepDescLines.length));
        doc.setFont("helvetica", "bold");
        doc.text(stepTitle, margin, yPos);
        yPos += lineHeight;
        
        doc.setFont("helvetica", "normal");
        doc.text(stepDescLines, margin + 5, yPos);
        yPos += stepDescLines.length * lineHeight;
        
        if (s.command) {
          const cmdLines = doc.splitTextToSize(`Comando: ${s.command}`, maxLineWidth - 10);
          checkPageBreak(cmdLines.length * lineHeight);
          doc.setFont("courier", "normal");
          doc.text(cmdLines, margin + 5, yPos);
          yPos += cmdLines.length * lineHeight;
          doc.setFont("helvetica", "normal");
        }
        yPos += 3;
      });
      yPos += lineHeight;
    };

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    checkPageBreak(lineHeight * 2);
    doc.text("Plan de Remediacion por Niveles", margin, yPos);
    yPos += lineHeight;

    renderLevel("Nivel Facil (Para cualquiera)", threat.facil);
    renderLevel("Nivel Intermedio (Configuracion & Herramientas)", threat.intermedio);
    renderLevel("Nivel Dificil (Administrador de Sistemas)", threat.dificil);
    renderLevel("Nivel Programador Experto (Forense)", threat.experto);

    // Append specific curated console commands for the current threat and difficulty level
    checkPageBreak(lineHeight * 3);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(`Secuencias de Comandos de Consola (${activeTab.toUpperCase()})`, margin, yPos);
    yPos += lineHeight * 2;

    const renderConsoleCommands = (shell: ShellEnvironment, shellName: string) => {
      const cmds = getCuratedCommandsForThreat(threat.id, activeTab, shell);
      if (cmds.length === 0) return;
      
      checkPageBreak(lineHeight * 2);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text(`Entorno: ${shellName}`, margin, yPos);
      yPos += lineHeight;
      
      doc.setFontSize(10);
      cmds.forEach((c, i) => {
        const cmdTitle = `${i + 1}. ${c.name}:`;
        const cmdDescLines = doc.splitTextToSize(c.description, maxLineWidth - 10);
        
        checkPageBreak(lineHeight * (2 + cmdDescLines.length));
        doc.setFont("helvetica", "bold");
        doc.text(cmdTitle, margin, yPos);
        yPos += lineHeight;
        
        doc.setFont("helvetica", "normal");
        doc.text(cmdDescLines, margin + 5, yPos);
        yPos += cmdDescLines.length * lineHeight;
        
        const cmdCodeLines = doc.splitTextToSize(`Comando: ${c.command}`, maxLineWidth - 10);
        checkPageBreak(cmdCodeLines.length * lineHeight);
        doc.setFont("courier", "normal");
        doc.text(cmdCodeLines, margin + 5, yPos);
        yPos += cmdCodeLines.length * lineHeight;
        
        if (c.warning) {
          const warningLines = doc.splitTextToSize(`Precaucion: ${c.warning}`, maxLineWidth - 10);
          checkPageBreak(warningLines.length * lineHeight);
          doc.setFont("helvetica", "italic");
          doc.setTextColor(200, 0, 0); // Red
          doc.text(warningLines, margin + 5, yPos);
          yPos += warningLines.length * lineHeight;
          doc.setTextColor(0, 0, 0); // Black
        }
        
        doc.setFont("helvetica", "normal");
        yPos += 3;
      });
      yPos += lineHeight;
    };

    renderConsoleCommands('cmd_user', 'CMD');
    renderConsoleCommands('ps_user', 'PowerShell');
    renderConsoleCommands('cmd_admin', 'CMD-Admin');
    renderConsoleCommands('ps_admin', 'PowerShell-Admin');

    checkPageBreak(lineHeight * 3);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(10);
    doc.text("Generado automaticamente por Akinator Informatico de Ciberseguridad.", margin, yPos);

    doc.save(`Reporte_Diagnostico_${threat.id}_${Date.now()}.pdf`);
  };

  const totalSteps = threat.facil.length + threat.intermedio.length + threat.dificil.length + threat.experto.length;
  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);

  const renderStepCard = (step: RemediationStep, index: number, badgeColor: string, levelName: string) => {
    const isDone = !!completedSteps[step.id];

    return (
      <div
        key={step.id}
        className={`p-4 rounded-xl border transition-all ${
          isDone
            ? 'bg-emerald-950/20 border-emerald-500/40 opacity-75'
            : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
        }`}
      >
        <div className="flex items-start gap-3">
          <button
            onClick={() => toggleStep(step.id)}
            className={`mt-1 flex-shrink-0 w-5 h-5 rounded flex items-center justify-center transition-colors cursor-pointer ${
              isDone
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-slate-600 hover:border-indigo-400 text-transparent'
            }`}
            title={isDone ? 'Marcar como pendiente' : 'Marcar como completado'}
          >
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${badgeColor}`}>
                {levelName} #{index + 1}
              </span>
              <h4 className={`text-sm md:text-base font-semibold ${isDone ? 'line-through text-slate-400' : 'text-slate-100'}`}>
                {step.title}
              </h4>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-2">
              {step.description}
            </p>

            {step.tip && (
              <div className="text-xs text-amber-200/90 bg-amber-950/30 border border-amber-800/40 px-3 py-1.5 rounded-lg mb-2 flex items-center gap-1.5">
                <span>💡</span>
                <span>{step.tip}</span>
              </div>
            )}

            {step.command && (
              <div className="mt-2 relative group bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-xs text-emerald-400 overflow-x-auto">
                <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1 border-b border-slate-800 pb-1">
                  <span>Terminal: {step.shell?.toUpperCase() || 'CMD'}</span>
                  <button
                    onClick={() => copyCommand(step.command!, step.id)}
                    className="flex items-center gap-1 text-slate-400 hover:text-white cursor-pointer px-2 py-0.5 rounded bg-slate-800/80 hover:bg-slate-700 transition-colors"
                  >
                    {copiedId === step.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copiar comando</span>
                      </>
                    )}
                  </button>
                </div>
                <code>{step.command}</code>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
      {/* Genie Avatar Eureka State */}
      <div className="mb-4 flex flex-col items-center">
        <GenieAvatar
          mood="eureka"
          confidenceScore={99}
          speechBubbleText={`¡He descubierto tu problema! Se trata de un caso de ${threat.titulo}.`}
          size="md"
        />
      </div>

      {/* Main Diagnostic Container */}
      <div className="w-full bg-slate-900/95 border border-indigo-500/40 rounded-2xl p-6 md:p-8 shadow-2xl shadow-indigo-950/60 backdrop-blur-xl mb-8">
        {/* Header Ribbon */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-start gap-4">
            <div className="p-3.5 rounded-2xl bg-indigo-950/80 border border-indigo-500/30 shadow-inner flex items-center justify-center">
              {getThreatIcon(threat.icono)}
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap mb-1">
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2 py-0.5 rounded">
                  {threat.categoria}
                </span>
                {getSeverityBadge(threat.severidad)}
                {threat.mitreRef && (
                  <a
                    href={threat.mitreRef.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-mono text-slate-400 hover:text-cyan-300 bg-slate-800 px-2 py-0.5 rounded flex items-center gap-1 transition-colors"
                  >
                    <span>MITRE {threat.mitreRef.techniqueId}</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                {threat.titulo}
              </h1>
              <p className="text-sm text-indigo-200/80 mt-0.5">
                {threat.subtitulo}
              </p>
            </div>
          </div>

          {/* Action buttons (Report & IA Deep Dive) */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => onOpenAiConsult(`Amenaza: ${threat.titulo}. Descripción: ${threat.descripcion}`)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs md:text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border border-purple-400/40 shadow-lg shadow-purple-950/40 cursor-pointer transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Consultar Perito IA</span>
            </button>

            <button
              onClick={downloadReport}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs md:text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Descargar</span> Reporte PDF
            </button>
          </div>
        </div>

        {/* Session History Accordion */}
        {history && history.length > 0 && (
          <div className="my-6 rounded-xl border border-slate-700/60 bg-slate-900/50 overflow-hidden">
            <button
              onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-800/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 text-slate-200 font-medium">
                <History className="w-4 h-4 text-indigo-400" />
                <span>Historial de Respuestas del Diagnóstico</span>
                <span className="ml-2 text-xs font-mono bg-indigo-900/50 text-indigo-300 px-2 py-0.5 rounded-full">
                  {history.length} pasos
                </span>
              </div>
              {isHistoryExpanded ? (
                <ChevronUp className="w-5 h-5 text-slate-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-400" />
              )}
            </button>
            
            <AnimatePresence>
              {isHistoryExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-slate-700/60"
                >
                  <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
                    {history.map((item, idx) => (
                      <div key={idx} className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                        <div className="text-xs text-slate-400 mb-1">
                          Pregunta {idx + 1}
                        </div>
                        <div className="text-sm text-slate-200 font-medium mb-2">
                          {item.question}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-md border border-indigo-500/30">
                            {item.answerText}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Threat Summary Box */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
          <div className="md:col-span-2 p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-cyan-400" />
              ¿Qué significa este diagnóstico?
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed">
              {threat.descripcion}
            </p>
            <div className="mt-3 text-xs text-indigo-300/90 font-mono bg-indigo-950/40 p-2 rounded-lg border border-indigo-900/40">
              <strong>Vector común de contagio:</strong> {threat.vectorInfeccion}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              Síntomas característicos
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {threat.sintomasClave.map((s, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-rose-400 mt-0.5">•</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Remediation Progress Bar */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 mb-6">
          <div className="flex items-center justify-between text-xs font-mono mb-1.5">
            <span className="text-slate-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Progreso de Desinfección & Reparación:
            </span>
            <span className="text-emerald-400 font-bold">
              {completedCount} de {totalSteps} pasos ({progressPercent}%)
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              style={{ width: `${progressPercent}%` }}
              className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-300 rounded-full"
            />
          </div>
        </div>

        {/* Level Tabs / Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 border-b border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-2 rounded-xl font-medium cursor-pointer transition-all whitespace-nowrap ${
              activeTab === 'all'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/50'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            📋 Ver Todos los Niveles
          </button>
          <button
            onClick={() => setActiveTab('facil')}
            className={`px-3.5 py-2 rounded-xl font-medium cursor-pointer transition-all whitespace-nowrap ${
              activeTab === 'facil'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/50'
                : 'text-slate-400 hover:text-emerald-300 hover:bg-slate-800/60'
            }`}
          >
            🟢 Nivel Fácil ({threat.facil.length})
          </button>
          <button
            onClick={() => setActiveTab('intermedio')}
            className={`px-3.5 py-2 rounded-xl font-medium cursor-pointer transition-all whitespace-nowrap ${
              activeTab === 'intermedio'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-900/50'
                : 'text-slate-400 hover:text-amber-300 hover:bg-slate-800/60'
            }`}
          >
            🟡 Intermedio ({threat.intermedio.length})
          </button>
          <button
            onClick={() => setActiveTab('dificil')}
            className={`px-3.5 py-2 rounded-xl font-medium cursor-pointer transition-all whitespace-nowrap ${
              activeTab === 'dificil'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-900/50'
                : 'text-slate-400 hover:text-rose-300 hover:bg-slate-800/60'
            }`}
          >
            🔴 Difícil ({threat.dificil.length})
          </button>
          <button
            onClick={() => setActiveTab('experto')}
            className={`px-3.5 py-2 rounded-xl font-medium cursor-pointer transition-all whitespace-nowrap ${
              activeTab === 'experto'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-900/50'
                : 'text-slate-400 hover:text-purple-300 hover:bg-slate-800/60'
            }`}
          >
            💀 Programador Experto ({threat.experto.length})
          </button>
        </div>

        {/* Step Cards List by Difficulty */}
        <div className="space-y-6">
          {/* NIVEL FÁCIL */}
          {(activeTab === 'all' || activeTab === 'facil') && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2 border-l-4 border-emerald-500 pl-2">
                <span>🟢</span> Nivel Fácil (Para cualquier usuario)
              </h3>
              <div className="space-y-2.5">
                {threat.facil.map((step, idx) =>
                  renderStepCard(step, idx, 'bg-emerald-950 text-emerald-300 border border-emerald-700/50', 'Fácil')
                )}
              </div>
            </div>
          )}

          {/* NIVEL INTERMEDIO */}
          {(activeTab === 'all' || activeTab === 'intermedio') && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2 border-l-4 border-amber-500 pl-2">
                <span>🟡</span> Nivel Intermedio (Configuración & Herramientas)
              </h3>
              <div className="space-y-2.5">
                {threat.intermedio.map((step, idx) =>
                  renderStepCard(step, idx, 'bg-amber-950 text-amber-300 border border-amber-700/50', 'Intermedio')
                )}
              </div>
            </div>
          )}

          {/* NIVEL DIFÍCIL */}
          {(activeTab === 'all' || activeTab === 'dificil') && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2 border-l-4 border-rose-500 pl-2">
                <span>🔴</span> Nivel Difícil (Administrador de Sistemas & Consola)
              </h3>
              <div className="space-y-2.5">
                {threat.dificil.map((step, idx) =>
                  renderStepCard(step, idx, 'bg-rose-950 text-rose-300 border border-rose-700/50', 'Difícil')
                )}
              </div>
            </div>
          )}

          {/* NIVEL PROGRAMADOR EXPERTO */}
          {(activeTab === 'all' || activeTab === 'experto') && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-purple-400 flex items-center gap-2 border-l-4 border-purple-500 pl-2">
                <span>💀</span> Nivel Programador Experto (Forense, Volcado de RAM & Desensamblado)
              </h3>
              <div className="space-y-2.5">
                {threat.experto.map((step, idx) =>
                  renderStepCard(step, idx, 'bg-purple-950 text-purple-300 border border-purple-700/50', 'Experto')
                )}
              </div>
            </div>
          )}
        </div>

        {/* Consola de Comando Section */}
        <div className="mt-8 border border-slate-800 rounded-xl overflow-hidden bg-slate-900/60 shadow-lg">
          <button
            onClick={() => {
              playSound('click');
              setIsConsoleExpanded(!isConsoleExpanded);
            }}
            className="w-full px-6 py-4 flex items-center justify-between bg-slate-950/80 hover:bg-slate-900 transition-colors border-b border-transparent"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-950/50 rounded-lg border border-emerald-900/50">
                <Terminal className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="text-left">
                <h3 className="text-sm md:text-base font-bold text-white">Consola de Comando</h3>
                <p className="text-xs text-slate-400">Herramientas CLI específicas para erradicar esta amenaza</p>
              </div>
            </div>
            <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isConsoleExpanded ? 'rotate-180' : ''}`} />
          </button>
          
          <AnimatePresence>
            {isConsoleExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t border-slate-800"
              >
                <div className="p-4 md:p-6 bg-[#0d1117]">
                  {/* Console Tabs */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 border-b border-slate-800 scrollbar-hide">
                    {[
                      { id: 'cmd_user', label: 'CMD', icon: 'C:\\>' },
                      { id: 'ps_user', label: 'PowerShell', icon: 'PS>' },
                      { id: 'cmd_admin', label: 'CMD (Admin)', icon: 'C:\\Windows>' },
                      { id: 'ps_admin', label: 'PowerShell (Admin)', icon: 'PS Admin>' }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => {
                          playSound('click');
                          setActiveConsoleTab(tab.id as ShellEnvironment);
                        }}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium transition-colors whitespace-nowrap ${
                          activeConsoleTab === tab.id
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800 hover:text-slate-300'
                        }`}
                      >
                        <span className="opacity-50">{tab.icon}</span>
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Commands List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {getCuratedCommandsForThreat(threat.id, 'all', activeConsoleTab).map((cmd, idx) => (
                      <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col hover:border-slate-700 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-sm font-bold text-slate-200">{cmd.name}</h4>
                          <button
                            onClick={() => copyCommand(cmd.command, `cmd-${idx}`)}
                            className="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-emerald-950/30 rounded-lg transition-colors cursor-pointer flex-shrink-0"
                            title="Copiar comando"
                          >
                            {copiedId === `cmd-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                        <p className="text-xs text-slate-400 mb-3 flex-1">{cmd.description}</p>
                        
                        <div className="bg-slate-950 rounded-lg p-3 font-mono text-[11px] text-emerald-300 overflow-x-auto border border-slate-800/80 mb-2">
                          <code>{cmd.command}</code>
                        </div>
                        
                        {cmd.warning && (
                          <div className="flex items-start gap-1.5 mt-auto text-[10px] text-rose-400 bg-rose-950/20 p-2 rounded-lg border border-rose-900/30">
                            <AlertTriangle className="w-3 h-3 flex-shrink-0 mt-0.5" />
                            <span>{cmd.warning}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Preventive Measures */}
        {threat.medidasPreventivas && threat.medidasPreventivas.length > 0 && (
          <div className="mt-8 pt-6 border-t border-slate-800 bg-slate-950/40 p-4 rounded-xl">
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Medidas Preventivas a Futuro
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              {threat.medidasPreventivas.map((m, idx) => (
                <li key={idx} className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between flex-wrap gap-4">
          <button
            onClick={() => {
              playSound('click');
              onRestart();
            }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 border border-indigo-400/40 shadow-lg shadow-indigo-950/50 cursor-pointer transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Diagnosticar otro problema</span>
          </button>

          <button
            onClick={() => onOpenAiConsult(`Amenaza: ${threat.titulo}. Explicación para principiante.`)}
            className="text-xs text-slate-400 hover:text-slate-200 cursor-pointer flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            ¿No entiendes un paso? Pídele a la IA que te guíe
          </button>
        </div>
      </div>
    </div>
  );
};
