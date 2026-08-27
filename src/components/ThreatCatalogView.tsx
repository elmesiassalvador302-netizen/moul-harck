import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Filter,
  LockKeyhole,
  Bug,
  Eye,
  Cpu,
  ShieldAlert,
  PhoneCall,
  WifiOff,
  FileX,
  HardDrive,
  Flame,
  AlertTriangle,
  Info,
  ChevronRight,
  ChevronDown,
  Terminal,
  ExternalLink,
  Shield,
  Network,
  ArrowRightLeft,
  Scale
} from 'lucide-react';
import { THREAT_SOLUTIONS } from '../data/threatsData';
import { ThreatSolution, SeverityLevel } from '../types';
import { playSound } from '../utils/audioFx';
import { ThreatEcosystemGraph } from './ThreatEcosystemGraph';

interface ThreatCatalogViewProps {
  onSelectThreat: (threat: ThreatSolution) => void;
}

export const ThreatCatalogView: React.FC<ThreatCatalogViewProps> = ({ onSelectThreat }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('Todos');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'graph' | 'compare'>('list');
  const [compareThreat1, setCompareThreat1] = useState<string>(Object.values(THREAT_SOLUTIONS)[0]?.id || '');
  const [compareThreat2, setCompareThreat2] = useState<string>(Object.values(THREAT_SOLUTIONS)[1]?.id || '');

  const categories = ['Todos', 'Malware', 'Espionaje', 'Red & Web', 'Ingeniería Social', 'Falla de Sistema', 'Hardware'];
  const severities = ['Todos', 'Crítico', 'Alto', 'Medio'];

  const threatsList = Object.values(THREAT_SOLUTIONS);

  const filteredThreats = threatsList.filter((threat) => {
    const matchesSearch =
      threat.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      threat.descripcion.toLowerCase().includes(searchQuery.toLowerCase()) ||
      threat.sintomasClave.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      threat.vectorInfeccion.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'Todos' || threat.categoria === selectedCategory;
    const matchesSeverity = selectedSeverity === 'Todos' || threat.severidad === selectedSeverity;

    return matchesSearch && matchesCategory && matchesSeverity;
  });

  const getThreatIcon = (iconName: string) => {
    switch (iconName) {
      case 'LockKeyhole': return <LockKeyhole className="w-5 h-5 text-rose-400" />;
      case 'Bug': return <Bug className="w-5 h-5 text-amber-400" />;
      case 'Eye': return <Eye className="w-5 h-5 text-purple-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-emerald-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-rose-400" />;
      case 'PhoneCall': return <PhoneCall className="w-5 h-5 text-amber-400" />;
      case 'WifiOff': return <WifiOff className="w-5 h-5 text-cyan-400" />;
      case 'FileX': return <FileX className="w-5 h-5 text-indigo-400" />;
      default: return <HardDrive className="w-5 h-5 text-slate-400" />;
    }
  };

  const getSeverityBadge = (severidad: SeverityLevel) => {
    switch (severidad) {
      case 'Crítico':
        return <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-rose-950/80 text-rose-300 border border-rose-600/40">Crítico</span>;
      case 'Alto':
        return <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-amber-950/80 text-amber-300 border border-amber-600/40">Alto</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-blue-950/80 text-blue-300 border border-blue-600/40">Medio</span>;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
              <Shield className="w-6 h-6 text-cyan-400" />
              <span>Matriz de Amenazas y Soluciones</span>
            </h2>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              Explora todas las patologías informáticas, sus síntomas forenses y las guías de remediación en 4 niveles.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                playSound('step');
                setViewMode(viewMode === 'compare' ? 'list' : 'compare');
              }}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold shadow-md transition-colors ${
                viewMode === 'compare' 
                  ? 'bg-rose-600 hover:bg-rose-500 text-white' 
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              <Scale className="w-4 h-4" />
              {viewMode === 'compare' ? 'Cerrar Comparación' : 'Comparar'}
            </button>
            <button
              onClick={() => {
                playSound('step');
                setViewMode(viewMode === 'list' || viewMode === 'compare' ? 'graph' : 'list');
              }}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-xl text-xs font-semibold shadow-md transition-colors"
            >
              <Network className="w-4 h-4" />
              {viewMode === 'graph' ? 'Ver Lista' : 'Ver Ecosistema'}
            </button>
            {viewMode === 'list' && (
              <div className="text-xs text-slate-400 font-mono bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 hidden sm:block">
                {filteredThreats.length} de {threatsList.length} listadas
              </div>
            )}
          </div>
        </div>

        {/* Search & Filters */}
        {viewMode === 'list' && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search bar */}
          <div className="relative sm:col-span-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por síntoma o nombre..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs md:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-400"
            />
          </div>

          {/* Category filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filtrar por categoría"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs md:text-sm text-slate-200 focus:outline-none focus:border-indigo-400"
            >
              {categories.map(c => (
                <option key={c} value={c}>Categoría: {c}</option>
              ))}
            </select>
          </div>

          {/* Severity filter */}
          <div>
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              aria-label="Filtrar por nivel de riesgo"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs md:text-sm text-slate-200 focus:outline-none focus:border-indigo-400"
            >
              {severities.map(s => (
                <option key={s} value={s}>Riesgo: {s}</option>
              ))}
            </select>
          </div>
        </div>
        )}
      </div>

      {viewMode === 'graph' && <ThreatEcosystemGraph />}

      {viewMode === 'compare' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[compareThreat1, compareThreat2].map((selectedId, idx) => {
            const currentThreat = threatsList.find(t => t.id === selectedId);
            return (
              <div key={`compare-${idx}`} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col gap-4">
                <select
                  value={selectedId}
                  onChange={(e) => idx === 0 ? setCompareThreat1(e.target.value) : setCompareThreat2(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm font-semibold text-slate-200 focus:outline-none focus:border-indigo-400"
                >
                  {threatsList.map(t => (
                    <option key={t.id} value={t.id}>{t.titulo}</option>
                  ))}
                </select>

                {currentThreat ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-800/80 pb-3">
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                        {getThreatIcon(currentThreat.icono)}
                      </div>
                      <div>
                        <div className="flex gap-2 mb-1">
                          <span className="text-[10px] font-mono uppercase bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                            {currentThreat.categoria}
                          </span>
                          {getSeverityBadge(currentThreat.severidad)}
                        </div>
                        <h3 className="text-lg font-bold text-white leading-tight">{currentThreat.titulo}</h3>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-xs font-semibold text-slate-400 mb-1">Descripción</h4>
                      <p className="text-sm text-slate-300">{currentThreat.descripcion}</p>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-slate-400 mb-1">Vector de Infección</h4>
                      <div className="bg-slate-950/50 p-2 rounded-lg border border-slate-800 text-xs text-slate-300 font-mono">
                        {currentThreat.vectorInfeccion}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-slate-400 mb-2">Síntomas Clave</h4>
                      <ul className="space-y-1.5">
                        {currentThreat.sintomasClave.map((sintoma, i) => (
                          <li key={i} className="flex items-start gap-1.5 text-xs text-slate-300">
                            <span className="text-indigo-400 font-bold">•</span> 
                            <span>{sintoma}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-10 text-slate-500 text-sm">Selecciona una amenaza</div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {viewMode === 'list' && (
        /* Threat Cards Grid */
        <div className="grid grid-cols-1 gap-4">
          {filteredThreats.map((threat) => {
            const isExpanded = expandedId === threat.id;

          return (
            <motion.div
              key={threat.id}
              layout
              className="bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-5 shadow-lg backdrop-blur-md transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                    {getThreatIcon(threat.icono)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-[10px] font-mono uppercase bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                        {threat.categoria}
                      </span>
                      {getSeverityBadge(threat.severidad)}
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {threat.titulo}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">
                      {threat.descripcion}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => {
                      playSound('step');
                      setExpandedId(isExpanded ? null : threat.id);
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isExpanded ? 'Contraer' : 'Ver niveles'}</span>
                    {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={() => {
                      playSound('click');
                      onSelectThreat(threat);
                    }}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-md shadow-indigo-950/40 cursor-pointer"
                  >
                    Abrir Solución
                  </button>
                </div>
              </div>

              {/* Quick symptoms preview */}
              <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap gap-2 text-[11px] text-slate-400">
                <span className="font-semibold text-slate-500">Síntomas:</span>
                {threat.sintomasClave.map((s, i) => (
                  <span key={i} className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800/60">
                    {s}
                  </span>
                ))}
              </div>

              {/* Expanded Remediation Levels */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 pt-4 border-t border-slate-800 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                      {/* Facil */}
                      <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-900/40">
                        <div className="font-bold text-emerald-400 mb-1.5 flex items-center gap-1">
                          <span>🟢</span> Fácil ({threat.facil.length})
                        </div>
                        <ul className="space-y-1 text-slate-300 text-[11px]">
                          {threat.facil.map((s, i) => (
                            <li key={i} className="line-clamp-2">• {s.title}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Intermedio */}
                      <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-900/40">
                        <div className="font-bold text-amber-400 mb-1.5 flex items-center gap-1">
                          <span>🟡</span> Intermedio ({threat.intermedio.length})
                        </div>
                        <ul className="space-y-1 text-slate-300 text-[11px]">
                          {threat.intermedio.map((s, i) => (
                            <li key={i} className="line-clamp-2">• {s.title}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Dificil */}
                      <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-900/40">
                        <div className="font-bold text-rose-400 mb-1.5 flex items-center gap-1">
                          <span>🔴</span> Difícil ({threat.dificil.length})
                        </div>
                        <ul className="space-y-1 text-slate-300 text-[11px]">
                          {threat.dificil.map((s, i) => (
                            <li key={i} className="line-clamp-2">• {s.title}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Experto */}
                      <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-900/40">
                        <div className="font-bold text-purple-400 mb-1.5 flex items-center gap-1">
                          <span>💀</span> Experto ({threat.experto.length})
                        </div>
                        <ul className="space-y-1 text-slate-300 text-[11px]">
                          {threat.experto.map((s, i) => (
                            <li key={i} className="line-clamp-2">• {s.title}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}

        {filteredThreats.length === 0 && (
          <div className="text-center py-12 bg-slate-900/50 rounded-2xl border border-slate-800 text-slate-400 text-sm">
            No se encontraron amenazas con los filtros aplicados.
          </div>
        )}
      </div>
      )}
    </div>
  );
};
