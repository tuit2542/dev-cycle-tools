"use client";

import { motion } from "framer-motion";
import { Sparkles, Code2, Check, Zap, AlertCircle } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

interface AnalysisReportProps {
  result: any;
  mode: "test" | "dev";
  filePath?: string;
  applied?: boolean;
  onApply?: () => void;
  onCopy?: (text: string) => void;
  feedback?: string;
  setFeedback?: (text: string) => void;
  onRefine?: () => void;
  loading?: boolean;
}

export default function AnalysisReport({
  result,
  mode,
  filePath,
  applied,
  onApply,
  onCopy,
  feedback,
  setFeedback,
  onRefine,
  loading
}: AnalysisReportProps) {
  const codeToDisplay = (result.suggestedCode || result.testCode || "").trim();

  if (mode === "dev") {
    return (
      <div className="flex-1 overflow-auto p-8 space-y-10 transition-colors duration-300">
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-purple-600 dark:text-purple-400 font-black text-xs uppercase tracking-[0.2em]">Strategy Plan</h3>
          </div>
          <div className="text-zinc-700 dark:text-zinc-300 text-[13px] leading-relaxed bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm transition-all">
            {result.strategyPlan || result.explanation || "No plan available for this version."}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                <Code2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-emerald-600 dark:text-emerald-400 font-black text-xs uppercase tracking-[0.2em]">Refined Implementation</h3>
            </div>
            <div className="flex items-center gap-2">
              {filePath && onApply && (
                <button
                  onClick={onApply}
                  className={`px-4 py-1.5 rounded-xl text-[9px] font-black transition-all flex items-center gap-2 border uppercase tracking-widest ${applied
                    ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-600"
                    : "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:opacity-90"
                    }`}
                >
                  {applied ? <Check size={12} /> : <Zap size={12} className="fill-current" />}
                  {applied ? "Applied" : "Apply Fix"}
                </button>
              )}
              <button
                onClick={() => onCopy?.(codeToDisplay)}
                className="text-[9px] font-black text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-xl uppercase tracking-widest border border-zinc-200 dark:border-zinc-700"
              >
                Copy
              </button>
            </div>
          </div>
          <div className="relative group/code rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl max-h-[600px] bg-zinc-950">
            <SyntaxHighlighter
              language="typescript"
              style={vscDarkPlus}
              showLineNumbers={true}
              lineNumberStyle={{ minWidth: '3em', paddingRight: '1em', color: '#4b5563', textAlign: 'right', fontSize: '10px' }}
              customStyle={{ margin: 0, padding: '1.5rem', fontSize: '12px', lineHeight: '1.6', background: 'transparent' }}
              wrapLines={true}
              wrapLongLines={true}
            >
              {codeToDisplay || "// No implementation data available"}
            </SyntaxHighlighter>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
              <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-amber-600 dark:text-amber-400 font-black text-xs uppercase tracking-[0.2em]">Impact Assessment</h3>
          </div>
          <div className="text-zinc-700 dark:text-zinc-300 text-[13px] leading-relaxed bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm transition-all">
            {result.impactAnalysis || "Impact assessment not calculated."}
          </div>
        </section>

        {/* REFINEMENT LOOP AREA */}
        {setFeedback && onRefine && (
          <div className="mt-12 pt-10 border-t border-zinc-100 dark:border-zinc-900 space-y-4">
            <div className="flex items-center gap-2 text-zinc-400 dark:text-zinc-600 text-[10px] font-black uppercase tracking-widest">
              <Zap size={14} className="text-amber-500" />
              Refine this version
            </div>
            <div className="relative group/feedback">
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="What should be improved or changed in this version?"
                className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 pr-32 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-700 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-all shadow-inner"
                rows={3}
              />
              <div className="absolute bottom-3 right-3 flex items-center gap-3">
                {loading && <div className="w-4 h-4 border-2 border-zinc-300 dark:border-zinc-700 border-t-zinc-950 dark:border-t-white rounded-full animate-spin" />}
                <button
                  onClick={onRefine}
                  disabled={loading || !feedback?.trim()}
                  className="px-6 py-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 text-[9px] font-black rounded-xl transition-all shadow-lg active:scale-95 uppercase tracking-widest"
                >
                  {loading ? "REFINING..." : "REFINE"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden transition-colors duration-300">
      <div className="p-5 border-b border-zinc-100 dark:border-zinc-900 bg-white/80 dark:bg-zinc-950/80 flex items-center justify-between backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[9px] font-black border border-blue-500/20 uppercase tracking-widest">
            {result.framework || "JEST SUITE"}
          </span>
          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 italic line-clamp-1 opacity-80 font-medium">{result.explanation || "Unit test suite generated successfully."}</p>
        </div>
        <button
          onClick={() => onCopy?.(codeToDisplay)}
          className="text-[9px] font-black text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-1.5 rounded-xl uppercase tracking-widest"
        >
          Copy
        </button>
      </div>
      <div className="flex-1 overflow-auto bg-zinc-950">
        <SyntaxHighlighter
          language="typescript"
          style={vscDarkPlus}
          showLineNumbers={true}
          lineNumberStyle={{ minWidth: '3em', paddingRight: '1em', color: '#4b5563', textAlign: 'right', fontSize: '10px' }}
          customStyle={{ margin: 0, padding: '2rem', fontSize: '12px', lineHeight: '1.6', background: 'transparent' }}
          wrapLines={true}
          wrapLongLines={true}
        >
          {codeToDisplay || "// No test code generated"}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
