"use client";

import { useState } from "react";
import { TestTube, Code2, Send, RotateCcw, Copy, Check } from "lucide-react";
import SkillSelector from "./SkillSelector";
import ModelSelector from "./ModelSelector";

interface TestGeneratorProps {
  initialMode?: "test" | "dev";
}

export default function TestGenerator({ initialMode = "test" }: TestGeneratorProps) {
  const [mode, setMode] = useState(initialMode);
  const [filePath, setFilePath] = useState("");
  const [prompt, setPrompt] = useState("");
  const [skillId, setSkillId] = useState("next-best-practices");
  const [modelId, setModelId] = useState("gemini-2.0-flash");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        body: JSON.stringify({ mode, filePath, prompt, skillId, modelId }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 transition-colors duration-300">
      {/* Precision Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl shadow-sm">
        <div className="flex gap-2 p-1 bg-zinc-50 dark:bg-zinc-900 rounded-lg border border-zinc-100 dark:border-zinc-800">
          <button
            onClick={() => setMode("test")}
            className={`px-6 py-2 rounded-md text-[10px] font-black uppercase tracking-widest transition-all ${mode === "test" ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm border border-zinc-200 dark:border-zinc-700" : "text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"}`}
          >
            Tests
          </button>
          <button
            onClick={() => setMode("dev")}
            className={`px-6 py-2 rounded-md text-[10px] font-black uppercase tracking-widest transition-all ${mode === "dev" ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm border border-zinc-200 dark:border-zinc-700" : "text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"}`}
          >
            Dev Cycle
          </button>
        </div>

        <div className="flex items-center gap-3">
          <SkillSelector selectedId={skillId} onSelect={setSkillId} />
          <div className="w-px h-6 bg-zinc-100 dark:bg-zinc-800" />
          <ModelSelector selectedId={modelId} onSelect={setModelId} />
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-250px)]">
        {/* Editor Side */}
        <div className="flex flex-col bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 flex items-center justify-between">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">Editor Workspace</h3>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Active</span>
            </div>
          </div>
          
          <div className="flex-1 p-8 flex flex-col space-y-6 overflow-auto">
            <div className="space-y-2">
              <label className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em] ml-1">Target File</label>
              <input 
                type="text"
                value={filePath}
                onChange={e => setFilePath(e.target.value)}
                placeholder="e.g. app/api/user/route.ts"
                className="w-full bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-xl px-5 py-3.5 text-sm font-bold text-zinc-900 dark:text-white placeholder:text-zinc-300 dark:placeholder:text-zinc-700 focus:outline-none focus:border-zinc-300 dark:focus:border-zinc-600 focus:bg-white dark:focus:bg-zinc-900 transition-all shadow-inner"
              />
            </div>

            <div className="flex-1 flex flex-col space-y-2">
              <label className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em] ml-1">Requirements / Prompt</label>
              <textarea 
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="Describe the logic or test requirements..."
                className="flex-1 w-full bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-2xl px-6 py-5 text-sm font-medium text-zinc-900 dark:text-white placeholder:text-zinc-300 dark:placeholder:text-zinc-700 focus:outline-none focus:border-zinc-300 dark:focus:border-zinc-600 focus:bg-white dark:focus:bg-zinc-900 transition-all resize-none shadow-inner"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-4 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-xl shadow-zinc-200 dark:shadow-none active:scale-[0.98]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/20 dark:border-zinc-900/20 border-t-white dark:border-t-zinc-900 rounded-full animate-spin" />
                  <span>Processing</span>
                </div>
              ) : (
                <>
                  <Send size={14} strokeWidth={3} />
                  <span>Execute Analysis</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Side */}
        <div className="flex flex-col bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex items-center justify-between">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">Agent Output</h3>
            {result && (
              <button 
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-1.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-[9px] font-black uppercase tracking-widest text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
              >
                {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                {copied ? "Copied" : "Copy Raw"}
              </button>
            )}
          </div>
          
          <div className="flex-1 p-8 overflow-auto">
            {result ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl font-mono text-[11px] text-zinc-600 dark:text-zinc-400 shadow-sm leading-relaxed overflow-x-auto">
                  <pre>{JSON.stringify(result, null, 2)}</pre>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-zinc-300 dark:text-zinc-800 space-y-4">
                <div className="p-6 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-3xl shadow-sm rotate-3 opacity-50 dark:opacity-20">
                  <RotateCcw size={32} strokeWidth={1} />
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em]">System Idle</p>
                  <p className="text-[9px] font-medium mt-1">Configure inputs and execute analysis</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}