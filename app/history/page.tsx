"use client";

import { Clock, Filter } from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import HistoryCard from "@/components/HistoryCard";

function HistoryContent() {
  const [history, setHistory] = useState<any[]>([]);
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const searchParams = useSearchParams();
  const targetId = searchParams.get("id");

  useEffect(() => {
    fetch("/api/history")
      .then(res => res.json())
      .then(data => {
        setHistory(data);
        // ถ้ามี id ส่งมา ให้หาว่าอยู่ Index ไหนแล้วกางออก
        if (targetId) {
          const idx = data.findIndex((item: any) => String(item.timestamp) === targetId);
          if (idx !== -1) setExpandedIdx(idx);
        }
      })
      .catch(err => console.error(err));
  }, [targetId]);

  const copyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <main className="p-10 max-w-7xl mx-auto space-y-12 transition-colors duration-300">
      <div className="flex items-end justify-between border-b border-zinc-100 dark:border-zinc-800 pb-10">
        <div>
          <h1 className="text-3xl font-black text-zinc-950 dark:text-white uppercase tracking-tighter italic">
            System<span className="text-zinc-300 dark:text-zinc-700">.</span>History
          </h1>
          <p className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.3em] mt-2">Log of all autonomous operations</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-zinc-200 rounded-lg text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500 hover:bg-zinc-50 transition-all">
          <Filter size={12} />
          Filter Logs
        </button>
      </div>

      <div className="space-y-4">
        {history.length > 0 ? history.map((item: any, idx: number) => (
          <HistoryCard 
            key={idx}
            item={item}
            idx={idx}
            isExpanded={expandedIdx === idx}
            onToggle={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
            onCopy={copyCode}
            copiedIdx={copiedIdx}
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          />
        )) : (
          <div className="h-64 border border-dashed border-zinc-200 rounded-2xl flex flex-col items-center justify-center text-zinc-400 space-y-3 bg-zinc-50/30">
            <Clock size={32} strokeWidth={1} className="opacity-20" />
            <p className="font-black uppercase tracking-[0.2em] text-[10px]">No operational history</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default function HistoryPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center font-black uppercase text-[10px] tracking-widest text-zinc-400 animate-pulse">Initializing System History...</div>}>
      <HistoryContent />
    </Suspense>
  );
}
