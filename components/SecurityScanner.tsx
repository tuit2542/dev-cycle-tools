"use client";

import { useState } from "react";
import { ShieldAlert, Send, Search, Terminal, AlertTriangle, CheckCircle2, Lock } from "lucide-react";
import ModelSelector from "./ModelSelector";
import AgentStatusSelector from "./AgentStatusSelector";

export default function SecurityScanner() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [agentStatus, setAgentStatus] = useState("principal");
  const [modelId, setModelId] = useState("gemini-2.0-flash");
  const [skillId, setSkillId] = useState("security-expert");

  const handleScan = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/security", {
        method: "POST",
        body: JSON.stringify({ code, agentStatus, modelId, skillId }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 transition-colors duration-300">
      <div className="flex items-center justify-between bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-50 dark:bg-red-950/30 text-red-500 rounded-lg flex items-center justify-center">
            <ShieldAlert size={18} />
          </div>
          <div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-950 dark:text-white leading-none">Security Audit</h2>
            <p className="text-[8px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mt-1">Autonomous Vulnerability Assessment</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <AgentStatusSelector selectedId={agentStatus} onSelect={setAgentStatus} compact />
          <div className="w-px h-6 bg-zinc-100 dark:bg-zinc-800" />
          <ModelSelector selectedId={modelId} onSelect={setModelId} compact />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-250px)]">
        <div className="flex flex-col bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 flex items-center justify-between">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">Security Protocol</h3>
            <div className="flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
               <span className="text-[9px] font-bold text-red-500 uppercase tracking-widest">Scanner Ready</span>
            </div>
          </div>
          
          <div className="flex-1 p-8 flex flex-col space-y-6">
            <div className="flex-1 flex flex-col space-y-2">
              <label className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em] ml-1">Source Code Input</label>
              <textarea 
                value={code}
                onChange={e => setCode(e.target.value)}
                placeholder="Paste code snippet or logic here for security analysis..."
                className="flex-1 w-full bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-2xl px-6 py-5 text-sm font-mono text-zinc-900 dark:text-white placeholder:text-zinc-300 dark:placeholder:text-zinc-700 focus:outline-none focus:border-red-200 dark:focus:border-red-900 focus:bg-white dark:focus:bg-zinc-900 transition-all resize-none shadow-inner"
              />
            </div>

            <button
              onClick={handleScan}
              disabled={loading}
              className="w-full py-4 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-xl active:scale-[0.98]"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/20 dark:border-zinc-900/20 border-t-white dark:border-t-zinc-900 rounded-full animate-spin" />
                  <span>Scanning</span>
                </div>
              ) : (
                <>
                  <ShieldAlert size={14} strokeWidth={3} />
                  <span>Start Audit</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="px-6 py-4 border-b border-zinc-800 bg-zinc-900 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
               </div>
               <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-2">Scan Report</h3>
            </div>
            <Lock size={12} className="text-zinc-700" />
          </div>
          
          <div className="flex-1 p-8 overflow-auto font-mono text-[11px] leading-relaxed">
            {loading ? (
              <div className="space-y-2 text-red-500/80">
                <p className="animate-pulse">{">"} INITIALIZING VULNERABILITY DATABASE...</p>
                <p className="animate-pulse delay-100">{">"} ANALYZING SOURCE CODE PATTERNS...</p>
                <p className="animate-pulse delay-200">{">"} CALCULATING RISK VECTORS...</p>
              </div>
            ) : result ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-emerald-500 font-black mb-6">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  [ AUDIT COMPLETE ]
                </div>
                <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-400">
                  <pre className="whitespace-pre-wrap">{JSON.stringify(result, null, 2)}</pre>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-zinc-800 space-y-4">
                <Terminal size={40} strokeWidth={1} className="opacity-20" />
                <div className="text-center">
                  <p className="text-[9px] font-black uppercase tracking-[0.3em]">Ready for Analysis</p>
                  <p className="text-[8px] font-medium mt-1">Audit log will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, color }: { label: string, value: string | number, color: string }) {
  const colorClass = color === 'red' ? 'text-red-500' : 'text-emerald-500';
  const icon = color === 'red' ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />;
  
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
      <p className="text-[8px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-1">{label}</p>
      <div className={`flex items-center gap-2 text-sm font-black uppercase tracking-tight ${colorClass}`}>
        {icon}
        {value}
      </div>
    </div>
  );
}
