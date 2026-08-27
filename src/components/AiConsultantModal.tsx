import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Send, Terminal, Loader2, ShieldCheck, AlertCircle, Bot } from 'lucide-react';
import { playSound } from '../utils/audioFx';

interface AiConsultantModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialContext?: string;
}

export const AiConsultantModal: React.FC<AiConsultantModalProps> = ({
  isOpen,
  onClose,
  initialContext = ''
}) => {
  const [prompt, setPrompt] = useState<string>('');
  const [threatContext, setThreatContext] = useState<string>(initialContext);
  const [loading, setLoading] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleConsult = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!prompt.trim() && !threatContext.trim()) return;

    playSound('click');
    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          threatContext: threatContext.trim(),
          symptoms: prompt.trim()
        })
      });

      let data;
      try {
        data = await response.json();
      } catch (e) {
        // Ignorar error de parseo
      }

      if (!response.ok) {
        throw new Error(data?.error || `Error en servidor: ${response.statusText}`);
      }

      if (data?.analysis) {
        setAnalysis(data.analysis);
        playSound('eureka');
      } else if (data?.fallback) {
        setAnalysis(
          `🛡️ **Diagnóstico Local Estimado:**\n\n1. **Aislamiento**: Desconecta inmediatamente el equipo de redes inalámbricas y cableadas.\n2. **Inspección de Procesos**: Abre PowerShell como Administrador y ejecuta:\n\`\`\`powershell\nGet-Process | Sort-Object CPU -Descending | Select-Object -First 10\n\`\`\`\n3. **Verificación de Integridad**: Ejecuta \`sfc /scannow\` en el símbolo del sistema.\n4. **Remediación**: Configura tu clave de Gemini en AI Studio para activar consultas forenses en tiempo real.`
        );
      } else if (data?.error) {
        setError(data.error);
      }
    } catch (err: any) {
      setError(err.message || 'Error de conexión con el servicio de análisis forense.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-2xl bg-slate-900 border border-indigo-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-5 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-950/80 border border-purple-500/40 text-purple-300">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Perito Forense de Ciberseguridad IA</span>
                <span className="text-[10px] font-mono bg-purple-900/60 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30">Gemini 3.7 Flash</span>
              </h3>
              <p className="text-xs text-slate-400">
                Consulta avanzada sobre síntomas específicos, logs de error o comandos
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {/* Context box if available */}
          {threatContext && (
            <div className="bg-indigo-950/40 border border-indigo-800/40 p-3 rounded-xl text-xs text-indigo-200">
              <span className="font-semibold text-indigo-300">Contexto seleccionado:</span> {threatContext}
            </div>
          )}

          {/* Quick prompt suggestions */}
          <div className="flex flex-wrap gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setPrompt('¿Cómo elimino este virus paso a paso sin perder mis fotos personales?')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700 transition-colors cursor-pointer"
            >
              ¿Cómo desinfectar sin perder datos?
            </button>
            <button
              type="button"
              onClick={() => setPrompt('Dame el script de PowerShell exacto para cerrar conexiones maliciosas salientes.')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700 transition-colors cursor-pointer"
            >
              Script de PowerShell de emergencia
            </button>
            <button
              type="button"
              onClick={() => setPrompt('Explícame en palabras muy sencillas qué daño puede hacer este malware.')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700 transition-colors cursor-pointer"
            >
              Explicación para no técnicos
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleConsult} className="space-y-3">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe lo que ves en tu pantalla, nombres de archivos sospechosos, mensajes de error o dudas técnicas..."
              rows={3}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-400 resize-none font-sans"
            />

            <button
              type="submit"
              disabled={loading || (!prompt.trim() && !threatContext.trim())}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border border-purple-400/40 shadow-lg shadow-purple-950/50 cursor-pointer transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-purple-200" />
                  <span>Analizando con inteligencia forense...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Generar Diagnóstico Personalizado</span>
                </>
              )}
            </button>
          </form>

          {/* Error display */}
          {error && (
            <div className="bg-rose-950/40 border border-rose-800/60 p-3 rounded-xl text-xs text-rose-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Analysis output */}
          {analysis && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 leading-relaxed font-sans whitespace-pre-wrap selection:bg-indigo-500 selection:text-white"
            >
              <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-emerald-400 mb-2 border-b border-slate-800 pb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Dictamen Técnico Forense</span>
              </div>
              {analysis}
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
