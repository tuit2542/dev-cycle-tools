"use client";

import { useState, useEffect } from "react";
import { Book, ChevronDown, Search, Cpu, Zap, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Skill {
  id: string;
  name: string;
  description: string;
  icon?: string;
}

interface SkillSelectorProps {
  selectedId: string;
  onSelect: (id: string) => void;
  compact?: boolean;
}

export default function SkillSelector({ selectedId, onSelect, compact }: SkillSelectorProps) {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/skills")
      .then(res => res.json())
      .then(data => setSkills(data))
      .catch(err => console.error(err));
  }, []);

  const selectedSkill = skills.find(s => s.id === selectedId);

  const filteredSkills = skills.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-3 px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:border-zinc-400 dark:hover:border-zinc-700 transition-all group ${compact ? 'h-10' : ''}`}
      >
        <div className="w-6 h-6 bg-zinc-950 dark:bg-white rounded-lg flex items-center justify-center text-white dark:text-zinc-950 shadow-sm">
          <Zap size={14} />
        </div>
        <div className="text-left">
          <p className="text-[8px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest leading-none">Knowledge Skill</p>
          <p className="text-[10px] font-black text-zinc-950 dark:text-white uppercase mt-0.5">{selectedSkill?.name || "Loading..."}</p>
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
              className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="p-4 border-b border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/50">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-600" size={14} />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search skills..."
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl py-2 pl-9 pr-4 text-xs font-medium text-zinc-900 dark:text-white outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                  />
                </div>
              </div>
              <div className="max-h-80 overflow-auto p-2 bg-white dark:bg-zinc-950">
                {filteredSkills.map(skill => (
                  <button
                    key={skill.id}
                    onClick={() => {
                      onSelect(skill.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-start gap-3 p-3 rounded-xl transition-all text-left ${
                      selectedId === skill.id ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-lg' : 'hover:bg-zinc-50 dark:hover:bg-zinc-900'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      selectedId === skill.id ? 'bg-white/10 dark:bg-zinc-800' : 'bg-zinc-100 dark:bg-zinc-900'
                    }`}>
                      <Book size={16} className={selectedId === skill.id ? 'text-white dark:text-zinc-950' : 'text-zinc-500'} />
                    </div>
                    <div>
                      <p className={`text-[11px] font-black uppercase tracking-tight ${selectedId === skill.id ? 'text-white dark:text-zinc-950' : 'text-zinc-900 dark:text-zinc-100'}`}>
                        {skill.name}
                      </p>
                      <p className={`text-[9px] mt-0.5 line-clamp-1 ${selectedId === skill.id ? 'text-white/60 dark:text-zinc-500' : 'text-zinc-500'}`}>
                        {skill.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
