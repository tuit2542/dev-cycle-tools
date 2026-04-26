"use client";

import { useState } from "react";
import { Cpu, ChevronDown, Sparkles, Zap, Flame } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const models = [
  { id: "gemini-3-flash-preview", name: "Gemini 3 Flash", type: "Ultra Fast / 1K RPM", icon: Zap, color: "text-blue-500" },
  { id: "gemini-2.0-flash", name: "Gemini 2 Flash", type: "High Throughput / 2K RPM", icon: Flame, color: "text-amber-500" },
  { id: "gemini-3.1-pro-preview", name: "Gemini 3.1 Pro", type: "Ultimate Logic", icon: Cpu, color: "text-purple-500" },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", type: "Expert Logic", icon: Sparkles, color: "text-zinc-400" },
];

interface ModelSelectorProps {
  selectedId: string;
  onSelect: (id: string) => void;
  compact?: boolean;
}

export default function ModelSelector({ selectedId, onSelect, compact }: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedModel = models.find(m => m.id === selectedId) || models[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-3 px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:border-zinc-400 dark:hover:border-zinc-700 transition-all group ${compact ? 'h-10' : ''}`}
      >
        <div className="w-6 h-6 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg flex items-center justify-center">
          <selectedModel.icon size={14} className={selectedModel.color} />
        </div>
        <div className="text-left">
          <p className="text-[8px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest leading-none">AI Engine</p>
          <p className="text-[10px] font-black text-zinc-950 dark:text-white uppercase mt-0.5">{selectedModel.name}</p>
        </div>
        <ChevronDown size={14} className={`text-zinc-300 dark:text-zinc-700 group-hover:text-zinc-500 dark:group-hover:text-zinc-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-64 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl z-50 p-2"
            >
              {models.map(model => (
                <button
                  key={model.id}
                  onClick={() => {
                    onSelect(model.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${selectedId === model.id ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-lg' : 'hover:bg-zinc-50 dark:hover:bg-zinc-900'
                    }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${selectedId === model.id ? 'bg-white/10 dark:bg-zinc-800' : 'bg-zinc-100 dark:bg-zinc-900'
                    }`}>
                    <model.icon size={16} className={selectedId === model.id ? 'text-white dark:text-zinc-950' : model.color} />
                  </div>
                  <div>
                    <p className={`text-[11px] font-black uppercase tracking-tight ${selectedId === model.id ? 'text-white dark:text-zinc-950' : 'text-zinc-950 dark:text-zinc-100'}`}>
                      {model.name}
                    </p>
                    <p className={`text-[9px] mt-0.5 uppercase tracking-widest font-bold ${selectedId === model.id ? 'text-zinc-400 dark:text-zinc-500' : 'text-zinc-500'}`}>
                      {model.type}
                    </p>
                  </div>
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
