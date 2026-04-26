"use client";

import { motion, Variants, AnimatePresence } from "framer-motion";
import {
  Clock,
  ChevronDown,
  Copy,
  Check,
  Code2,
  ShieldAlert,
  TestTube,
  Cpu
} from "lucide-react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

interface HistoryCardProps {
  item: any;
  idx: number;
  isExpanded: boolean;
  onToggle: () => void;
  onCopy: (code: string, idx: number) => void;
  copiedIdx: number | null;
  variants: Variants;
}

export default function HistoryCard({
  item,
  idx,
  isExpanded,
  onToggle,
  onCopy,
  copiedIdx,
  variants
}: HistoryCardProps) {
  const displayCode = item.suggestedCode || item.testCode;

  return (
    <motion.div
      variants={variants}
      className={`bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm ${isExpanded ? 'ring-1 ring-zinc-950 dark:ring-white border-transparent' : 'hover:border-zinc-300 dark:hover:border-zinc-700'
        }`}
    >
      <div
        onClick={onToggle}
        className="px-6 py-5 flex items-center gap-5 cursor-pointer group"
      >
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.mode === 'security' ? 'bg-red-50 dark:bg-red-950/30 text-red-500' :
          item.mode === 'dev' ? 'bg-purple-50 dark:bg-purple-950/30 text-purple-500' : 'bg-blue-50 dark:bg-blue-950/30 text-blue-500'
          }`}>
          {item.mode === 'security' ? <ShieldAlert size={18} /> : item.mode === 'dev' ? <Code2 size={18} /> : <TestTube size={18} />}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-[11px] font-black text-zinc-950 dark:text-white uppercase tracking-tight truncate">
              {item.filePath?.split(/[\\/]/).pop() || "Untitled Operation"}
            </h3>
            <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-900 text-[8px] font-black text-zinc-500 uppercase rounded-md border border-zinc-200 dark:border-zinc-800">
              {item.mode}
            </span>
          </div>
          <div className="flex items-center gap-4 text-[9px] font-bold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest">
            <span className="flex items-center gap-1"><Clock size={10} /> {new Date(item.timestamp).toLocaleTimeString()}</span>
            <span className="flex items-center gap-1"><Cpu size={10} /> {item.modelId || "Auto-Select"}</span>
          </div>
        </div>

        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isExpanded ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rotate-180' : 'text-zinc-300 dark:text-zinc-700 group-hover:text-zinc-950 dark:group-hover:text-white'
          }`}>
          <ChevronDown size={16} />
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-zinc-100 dark:border-zinc-900 bg-zinc-50/30 dark:bg-zinc-900/10"
          >
            <div className="p-8 space-y-8">
              {/* Primary Code Output */}
              {(item.suggestedCode || item.testCode) && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center px-1">
                    <p className="text-[10px] font-black text-zinc-950 dark:text-white uppercase tracking-widest flex items-center gap-2">
                      <Code2 size={14} className="text-emerald-500" />
                      Generated Implementation
                    </p>
                    <button
                      onClick={() => onCopy(item.suggestedCode || item.testCode, idx)}
                      className="flex items-center gap-2 text-[9px] font-black text-zinc-400 dark:text-zinc-600 hover:text-zinc-950 dark:hover:text-white uppercase tracking-widest transition-all"
                    >
                      {copiedIdx === idx ? <Check size={10} className="text-emerald-500" /> : <Copy size={10} />}
                      {copiedIdx === idx ? "Copied Code" : "Copy Code"}
                    </button>
                  </div>
                  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl bg-zinc-950">
                    <SyntaxHighlighter
                      language="typescript"
                      style={vscDarkPlus}
                      showLineNumbers={true}
                      lineNumberStyle={{ minWidth: '3em', paddingRight: '1em', color: '#4b5563', textAlign: 'right', fontSize: '10px' }}
                      customStyle={{ margin: 0, padding: '1.5rem', fontSize: '12px', lineHeight: '1.6', background: 'transparent' }}
                      wrapLines={true}
                      wrapLongLines={true}
                    >
                      {(item.suggestedCode || item.testCode || "").trim()}
                    </SyntaxHighlighter>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <p className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">Prompt / Context</p>
                  <div className="p-5 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-[12px] font-medium text-zinc-600 dark:text-zinc-400 leading-relaxed shadow-sm">
                    {item.prompt || "No prompt recorded"}
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">Full File Path</p>
                  <div className="p-5 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-[11px] font-mono text-zinc-500 dark:text-zinc-600 break-all shadow-sm">
                    {item.filePath || "N/A"}
                  </div>
                </div>
              </div>

              {/* Secondary Result Metadata */}
              <div className="pt-6 border-t border-zinc-100 dark:border-zinc-900 space-y-3">
                <div className="flex justify-between items-center px-1">
                  <p className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest italic opacity-60">Technical Metadata (JSON)</p>
                  <button
                    onClick={() => onCopy(JSON.stringify(item.result || {}, null, 2), idx)}
                    className="text-[9px] font-black text-zinc-400 dark:text-zinc-600 hover:text-zinc-950 dark:hover:text-white uppercase tracking-widest"
                  >
                    Copy Raw Result
                  </button>
                </div>
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden opacity-50 hover:opacity-100 transition-opacity">
                  <SyntaxHighlighter
                    language="json"
                    style={vscDarkPlus}
                    customStyle={{ margin: 0, padding: '1.5rem', fontSize: '10px', lineHeight: '1.4', background: 'transparent' }}
                    wrapLines={true}
                    wrapLongLines={true}
                  >
                    {JSON.stringify(item.result || {}, null, 2)}
                  </SyntaxHighlighter>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function InfoItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-white p-3 border border-zinc-100 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <p className="text-[8px] font-black text-zinc-300 uppercase tracking-[0.2em] mb-1">{label}</p>
      <p className="text-[10px] font-black text-zinc-900 truncate uppercase">{value}</p>
    </div>
  );
}
