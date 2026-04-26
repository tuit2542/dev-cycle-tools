"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  ShieldCheck,
  Code2,
  TestTube,
  TrendingUp,
  Clock,
  Zap,
  ArrowRight,
  Database,
  Cpu
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Dashboard() {
  const [history, setHistory] = useState<any[]>([]);
  const [stats, setStats] = useState({
    tests: 0,
    security: 0,
    dev: 0,
    total: 0
  });

  useEffect(() => {
    fetch("/api/history")
      .then(res => res.json())
      .then(data => {
        setHistory(data);
        const s = { tests: 0, security: 0, dev: 0, total: data.length };
        data.forEach((item: any) => {
          if (item.mode === 'test') s.tests++;
          if (item.mode === 'security') s.security++;
          if (item.mode === 'dev') s.dev++;
        });
        setStats(s);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <main className="p-10 max-w-7xl mx-auto space-y-12 transition-colors duration-300">
      {/* Precision Header */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-zinc-100 dark:border-zinc-800 pb-10">
        <div>
          <h1 className="text-3xl font-black text-zinc-950 dark:text-white uppercase tracking-tighter italic">
            System<span className="text-zinc-300 dark:text-zinc-700">.</span>Overview
          </h1>
          <p className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.3em] mt-2">Autonomous Operations Control Center</p>
        </div>

        <div className="flex items-center gap-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-2xl">
          <div className="text-right">
            <p className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest leading-none">Active Compute</p>
            <p className="text-[11px] font-black text-zinc-900 dark:text-white uppercase mt-1">Gemini 2.0.Flash</p>
          </div>
          <div className="w-10 h-10 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-center text-emerald-500 shadow-sm">
            <Cpu size={18} />
          </div>
        </div>
      </section>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Resource Usage & Quota - Minimal Tech Style */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[400px]">
          <div className="flex justify-between items-start mb-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Database size={16} className="text-zinc-400 dark:text-zinc-600" />
                <h2 className="text-[11px] font-black text-zinc-950 dark:text-white uppercase tracking-[0.2em]">Resource Quota</h2>
              </div>
              <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">Operational capacity limits</p>
            </div>
            <div className="flex gap-2">
               <span className="px-3 py-1 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-full text-[9px] font-black uppercase">Active</span>
            </div>
          </div>

          <div className="space-y-10">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-2">Request Volume</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-zinc-950 dark:text-white italic">{stats.total}</span>
                  <span className="text-xs font-bold text-zinc-300 dark:text-zinc-700">/ 1000</span>
                </div>
              </div>
              <div>
                <p className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-2">Compute Units</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-blue-600 dark:text-blue-400 italic">{(stats.total * 1.4).toFixed(1)}k</span>
                  <span className="text-xs font-bold text-zinc-300 dark:text-zinc-700">USED</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em]">
                <span>Quota Consumption</span>
                <span className="text-zinc-950 dark:text-white">{((stats.total / 1000) * 100).toFixed(1)}%</span>
              </div>
              <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-900 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(stats.total / 1000) * 100}%` }}
                  className="h-full bg-zinc-950 dark:bg-white"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 flex gap-6 border-t border-zinc-100 dark:border-zinc-900 pt-8">
             <Stat label="Tests" value={stats.tests} />
             <Stat label="Scans" value={stats.security} />
             <Stat label="Cycles" value={stats.dev} />
          </div>
        </div>

        {/* Recent Activity Card */}
        <div className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-[11px] font-black text-zinc-950 dark:text-white uppercase tracking-[0.2em] italic">Recent Logs</h2>
            <Link href="/history" className="text-[9px] font-black text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors uppercase tracking-widest">History</Link>
          </div>

          <div className="flex-1 space-y-3 overflow-hidden">
            {history.slice(0, 6).map((item, i) => (
              <Link key={i} href={`/history?id=${item.timestamp}`} className="block">
                <div className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 p-4 rounded-xl flex items-center gap-4 group hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.02)] active:scale-[0.98]">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    item.mode === 'security' ? 'bg-red-50 dark:bg-red-950/30 text-red-500' :
                    item.mode === 'dev' ? 'bg-purple-50 dark:bg-purple-950/30 text-purple-500' : 'bg-blue-50 dark:bg-blue-950/30 text-blue-500'
                  }`}>
                    {item.mode === 'security' ? <ShieldCheck size={14} /> : item.mode === 'dev' ? <Code2 size={14} /> : <TestTube size={14} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-black text-zinc-900 dark:text-white truncate uppercase tracking-tight">{item.filePath?.split(/[\\/]/).pop() || "System Task"}</p>
                    <p className="text-[8px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mt-0.5">{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <ArrowRight size={12} className="text-zinc-200 dark:text-zinc-800 group-hover:text-zinc-950 dark:group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
                </div>
              </Link>
            ))}
          </div>

          <Link
            href="/dev-cycle"
            className="mt-8 w-full py-4 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-xl text-center font-black text-[10px] uppercase tracking-[0.3em] hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all shadow-lg"
          >
            New Session
          </Link>
        </div>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string, value: number }) {
  return (
    <div>
      <p className="text-[8px] font-black text-zinc-300 dark:text-zinc-700 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-xl font-black text-zinc-950 dark:text-white italic">{value}</p>
    </div>
  );
}
