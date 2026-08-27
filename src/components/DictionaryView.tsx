import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, BookA, Code2, Info, ChevronRight, X } from 'lucide-react';
import { DICTIONARY_DATA, DictionaryItem } from '../data/dictionaryData';
import { playSound } from '../utils/audioFx';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const DictionaryView: React.FC = () => {
  const [selectedLetter, setSelectedLetter] = useState<string>('A');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<DictionaryItem | null>(null);

  const filteredItems = useMemo(() => {
    let items = DICTIONARY_DATA;
    
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      items = items.filter(item => 
        item.term.toLowerCase().includes(q) || 
        item.definition.toLowerCase().includes(q)
      );
    } else {
      items = items.filter(item => item.letter === selectedLetter);
    }
    
    return items;
  }, [selectedLetter, searchQuery]);

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      
      {/* Header and Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center relative z-10">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BookA className="w-6 h-6 text-emerald-400" />
              Diccionario del Programador (A-Z)
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Colección completa de 1300 conceptos técnicos, definiciones e implementaciones. (50 por letra)
            </p>
          </div>
          
          {/* Search */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Buscar concepto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-white text-sm rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all placeholder:text-slate-600"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* Alphabet Filter */}
        {!searchQuery && (
          <div className="mt-6">
            <div className="flex flex-wrap gap-1.5">
              {ALPHABET.map(letter => (
                <button
                  key={letter}
                  onClick={() => {
                    playSound('click');
                    setSelectedLetter(letter);
                  }}
                  className={`w-8 h-8 rounded-lg text-sm font-bold flex items-center justify-center transition-all ${
                    selectedLetter === letter 
                      ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' 
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* List Column */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden flex flex-col h-[600px]">
          <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              {searchQuery ? 'Resultados' : `Letra ${selectedLetter}`}
            </h3>
            <span className="text-xs text-slate-500 font-mono">
              {filteredItems.length} entradas
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    playSound('step');
                    setSelectedItem(item);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between group ${
                    selectedItem?.id === item.id
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'text-slate-300 hover:bg-slate-800/50 hover:text-white border border-transparent'
                  }`}
                >
                  <span className="text-sm font-medium truncate pr-2">{item.term}</span>
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform ${selectedItem?.id === item.id ? 'text-emerald-400' : 'text-slate-600 group-hover:text-slate-400'}`} />
                </button>
              ))
            ) : (
              <div className="p-8 text-center text-slate-500 text-sm">
                No se encontraron conceptos.
              </div>
            )}
          </div>
        </div>

        {/* Detail Column */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selectedItem ? (
              <motion.div
                key={selectedItem.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden h-full"
              >
                <div className="bg-slate-950/80 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    {selectedItem.term}
                  </h3>
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold flex items-center justify-center border border-emerald-500/20">
                    {selectedItem.letter}
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Definition */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                      <Info className="w-4 h-4 text-emerald-400" />
                      Definición
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                      {selectedItem.definition}
                    </p>
                  </div>

                  {/* Implementation */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-indigo-400" />
                      Implementación / Concepto en Código
                    </h4>
                    <div className="bg-[#0d1117] rounded-xl border border-slate-800 overflow-hidden relative">
                      <div className="absolute top-0 left-0 w-full h-8 bg-slate-950 border-b border-slate-800 flex items-center px-4 gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <pre className="p-4 pt-12 text-sm text-slate-300 font-mono overflow-x-auto custom-scrollbar">
                        <code>{selectedItem.implementation}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-900/50 border border-slate-800/50 border-dashed rounded-2xl h-[600px] flex flex-col items-center justify-center text-slate-500 p-8 text-center">
                <BookA className="w-12 h-12 text-slate-700 mb-4" />
                <h3 className="text-lg font-bold text-slate-400 mb-2">Selecciona un concepto</h3>
                <p className="text-sm max-w-md">
                  Explora el diccionario alfabéticamente o utiliza la barra de búsqueda para encontrar estructuras de datos, algoritmos, y patrones de diseño específicos.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
