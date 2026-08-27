import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Shield, Play, RotateCcw, Zap, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { playSound } from '../utils/audioFx';

type ShellType = 'CMD' | 'PowerShell';

interface PracticeConsoleViewProps {}

export const PracticeConsoleView: React.FC<PracticeConsoleViewProps> = () => {
  const [shell, setShell] = useState<ShellType>('PowerShell');
  const [isAdmin, setIsAdmin] = useState<boolean>(true);
  const [history, setHistory] = useState<{ command: string; output: string; isError: boolean; solutions?: string[] }[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentInput.trim()) return;
    
    playSound('click');
    const cmd = currentInput.trim();
    
    // Simulate terminal logic
    let output = '';
    let isError = false;
    let solutions: string[] | undefined = undefined;

    const lowerCmd = cmd.toLowerCase();

    // Mock responses for common commands
    if (lowerCmd === 'clear' || lowerCmd === 'cls') {
      setHistory([]);
      setCurrentInput('');
      return;
    } else if (lowerCmd.includes('netstat')) {
      output = "Conexiones activas\n\n  Proto  Dirección local        Dirección remota       Estado           PID\n  TCP    127.0.0.1:443         192.168.1.5:54321      ESTABLISHED      4321\n  TCP    192.168.1.10:80       10.0.0.5:12345         LISTENING        8080";
    } else if (lowerCmd.includes('sfc /scannow')) {
      if (!isAdmin) {
        isError = true;
        output = "Debes ser administrador con una sesión de consola activa para poder usar la utilidad sfc.";
        solutions = [
          "Ejecuta la terminal como Administrador (Clic derecho > Ejecutar como Administrador).",
          "Asegúrate de que estás en la pestaña 'CMD-Admin' o 'PowerShell-Admin' de esta consola de práctica.",
          "Verifica que el servicio 'Instalador de módulos de Windows' (TrustedInstaller) no esté deshabilitado."
        ];
      } else {
        output = "Iniciando examen en el sistema. Este proceso tardará algún tiempo.\n\nIniciando la fase de comprobación del examen del sistema.\nSe completó la comprobación del 100%.\n\nProtección de recursos de Windows encontró archivos dañados y los reparó correctamente.";
      }
    } else if (lowerCmd.includes('dism')) {
      if (!isAdmin) {
        isError = true;
        output = "Error: 740. Se requieren permisos elevados para ejecutar DISM.";
        solutions = [
          "Cambia al modo Administrador en la consola superior derecha.",
          "Ejecuta: Start-Process powershell -Verb runAs si estás en un entorno real."
        ];
      } else {
        output = "Herramienta Administración y mantenimiento de imágenes de implementación\nVersión: 10.0.19041.844\n\nVersión de imagen: 10.0.19041.928\n\n[==========================100.0%==========================]\nLa operación de restauración finalizó correctamente.\nLa operación se completó correctamente.";
      }
    } else if (lowerCmd.includes('ping')) {
      output = "Haciendo ping a google.com [142.250.190.46] con 32 bytes de datos:\nRespuesta desde 142.250.190.46: bytes=32 tiempo=14ms TTL=117\nRespuesta desde 142.250.190.46: bytes=32 tiempo=15ms TTL=117\n\nEstadísticas de ping para 142.250.190.46:\n    Paquetes: enviados = 2, recibidos = 2, perdidos = 0 (0% perdidos)";
    } else if (lowerCmd.includes('get-process')) {
      if (shell === 'CMD') {
        isError = true;
        output = "'Get-Process' no se reconoce como un comando interno o externo, programa o archivo por lotes ejecutable.";
        solutions = [
          "Este es un Cmdlet de PowerShell. Cambia el tipo de terminal a 'PowerShell' arriba.",
          "Si estás en CMD, utiliza 'tasklist' en su lugar para ver los procesos."
        ];
      } else {
        output = "Handles  NPM(K)    PM(K)      WS(K)     CPU(s)     Id  SI ProcessName\n-------  ------    -----      -----     ------     --  -- -----------\n    432      24    21340      34512       1.23   4321   1 chrome\n    120      12     4500       8200       0.45   1024   1 svchost\n     80       8     2000       4000       0.10    512   0 System";
      }
    } else if (lowerCmd.includes('tasklist')) {
      output = "Nombre de imagen               PID Nombre de sesión Núm. de ses       Uso de mem.\n========================= ======== ================ =========== ==================\nSystem Idle Process              0 Services                   0               8 KB\nSystem                           4 Services                   0              16 KB\nRegistry                       124 Services                   0          34.120 KB\nsvchost.exe                   1024 Services                   0          15.340 KB";
    } else if (lowerCmd.includes('Get-MpThreatDetection') || lowerCmd.includes('Start-MpScan')) {
       if (shell === 'CMD') {
          isError = true;
          output = "El comando Start-MpScan o Get-MpThreatDetection no existe en CMD.";
          solutions = [
             "Cambia a PowerShell para usar los módulos de Microsoft Defender (Defender Cmdlets)."
          ];
       } else if (!isAdmin) {
          isError = true;
          output = "Start-MpScan : Acceso denegado. Debes ejecutar PowerShell como Administrador.";
          solutions = [
             "Activa el botón 'Admin' en la parte superior derecha de esta consola de práctica."
          ];
       } else {
          output = "Iniciando análisis rápido de Windows Defender Antivirus...\nProgreso: 100%\nAnálisis completado. No se detectaron amenazas actuales. (Status: Clean)";
       }
    } else {
      // Simulate random valid or unknown
      isError = true;
      output = `'${cmd}' no se reconoce como un comando interno o externo, o no está implementado en este simulador de práctica profesional.`;
      solutions = [
        "Verifica la ortografía del comando.",
        "Prueba con comandos soportados en el laboratorio: sfc /scannow, dism, netstat, ping, tasklist, Get-Process, Start-MpScan",
        "Asegúrate de estar usando la sintaxis correcta para el entorno seleccionado (CMD vs PowerShell)."
      ];
    }

    setHistory(prev => [...prev, { command: cmd, output, isError, solutions }]);
    setCurrentInput('');
  };

  const getPrompt = () => {
    const adminPrefix = isAdmin ? 'Administrador: ' : '';
    const dir = shell === 'CMD' ? 'C:\\Windows\\system32>' : 'PS C:\\Windows\\system32> ';
    return `${adminPrefix}${dir}`;
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 relative z-10">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Terminal className="w-6 h-6 text-cyan-400" />
              Laboratorio de Práctica Profesional
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Entorno seguro para simular comandos técnicos, aprender de los errores y verificar soluciones.
            </p>
          </div>
          
          <div className="flex items-center gap-3 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
              <button 
                onClick={() => { playSound('click'); setShell('CMD'); }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${shell === 'CMD' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                CMD
              </button>
              <button 
                onClick={() => { playSound('click'); setShell('PowerShell'); }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${shell === 'PowerShell' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                PowerShell
              </button>
            </div>
            
            <button 
              onClick={() => { playSound('click'); setIsAdmin(!isAdmin); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors border ${isAdmin ? 'bg-amber-950/80 text-amber-400 border-amber-500/50' : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'}`}
            >
              <Shield className="w-3.5 h-3.5" />
              Admin
            </button>
          </div>
        </div>

        {/* Terminal Window */}
        <div className="bg-black/90 border border-slate-700 rounded-xl overflow-hidden shadow-2xl font-mono text-sm relative">
          <div className="bg-slate-800/80 px-4 py-2 border-b border-slate-700 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
            <div className="mx-auto text-xs text-slate-400 font-sans font-medium flex items-center gap-2">
              {isAdmin && <Shield className="w-3 h-3 text-amber-400" />}
              {shell === 'CMD' ? 'Símbolo del sistema' : 'Windows PowerShell'}
            </div>
            <button 
              onClick={() => { playSound('click'); setHistory([]); }}
              className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors"
              title="Limpiar consola (clear)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
          
          <div className="p-4 h-[450px] overflow-y-auto text-slate-300">
            <div className="mb-4 text-slate-400">
              {shell === 'CMD' ? (
                <>Microsoft Windows [Versión 10.0.19045.2965]<br/>(c) Microsoft Corporation. Todos los derechos reservados.</>
              ) : (
                <>Windows PowerShell<br/>Copyright (C) Microsoft Corporation. Todos los derechos reservados.<br/><br/>Prueba la nueva tecnología multiplataforma de PowerShell https://aka.ms/pscore6</>
              )}
            </div>

            {history.map((item, idx) => (
              <div key={idx} className="mb-4">
                <div className="flex items-start">
                  <span className={shell === 'PowerShell' ? 'text-amber-300' : 'text-slate-300'}>{getPrompt()}</span>
                  <span className="ml-1 text-white">{item.command}</span>
                </div>
                
                {item.output && (
                  <div className={`mt-1 whitespace-pre-wrap ${item.isError ? 'text-rose-400' : 'text-slate-300'}`}>
                    {item.output}
                  </div>
                )}
                
                {item.isError && item.solutions && item.solutions.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }} 
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 bg-slate-900/80 border-l-2 border-emerald-500 p-3 rounded-r-lg"
                  >
                    <div className="flex items-center gap-1.5 text-emerald-400 font-sans font-bold text-xs mb-2">
                      <Zap className="w-3.5 h-3.5" />
                      SOLUCIONES Y RECOMENDACIONES TÉCNICAS:
                    </div>
                    <ul className="space-y-1.5">
                      {item.solutions.map((sol, i) => (
                        <li key={i} className="flex items-start gap-1.5 text-emerald-100 font-sans text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            ))}
            
            <form onSubmit={handleCommand} className="flex items-start">
              <span className={shell === 'PowerShell' ? 'text-amber-300' : 'text-slate-300'}>{getPrompt()}</span>
              <input 
                type="text" 
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                className="flex-1 ml-1 bg-transparent border-none outline-none text-white font-mono"
                autoFocus
                autoComplete="off"
                spellCheck="false"
              />
            </form>
            <div ref={bottomRef} />
          </div>
        </div>
        
        {/* Helper panel */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800">
            <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              Comandos de Práctica Soportados
            </h4>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <span className="bg-slate-900 text-cyan-300 px-2 py-1 rounded border border-slate-800">sfc /scannow</span>
              <span className="bg-slate-900 text-cyan-300 px-2 py-1 rounded border border-slate-800">dism</span>
              <span className="bg-slate-900 text-cyan-300 px-2 py-1 rounded border border-slate-800">netstat</span>
              <span className="bg-slate-900 text-cyan-300 px-2 py-1 rounded border border-slate-800">tasklist</span>
              <span className="bg-slate-900 text-cyan-300 px-2 py-1 rounded border border-slate-800">Get-Process</span>
              <span className="bg-slate-900 text-cyan-300 px-2 py-1 rounded border border-slate-800">Start-MpScan</span>
              <span className="bg-slate-900 text-cyan-300 px-2 py-1 rounded border border-slate-800">ping</span>
              <span className="bg-slate-900 text-cyan-300 px-2 py-1 rounded border border-slate-800">clear / cls</span>
            </div>
          </div>
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800">
            <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              Experimentación Guiada
            </h4>
            <p className="text-xs text-slate-400">
              Prueba ejecutar comandos de PowerShell (como <code className="text-amber-200">Get-Process</code>) en la pestaña CMD para observar cómo falla el sistema y te proporciona soluciones inmediatas, aprendiendo las diferencias entre los shells y permisos de administrador.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
