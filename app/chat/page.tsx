"use client";

import ChatInterface from "@/components/ChatInterface";
import { motion } from "framer-motion";
import { MessageSquare, Zap, ShieldCheck, Terminal } from "lucide-react";

export default function ChatPage() {
  return (
    <main className="p-6 md:p-12 max-w-[1600px] mx-auto space-y-12 transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-zinc-100 dark:border-zinc-800 pb-10">
        <div>
          <h1 className="text-3xl font-black text-zinc-950 dark:text-white uppercase tracking-tighter italic">
            Autonomous<span className="text-zinc-300 dark:text-zinc-700">.</span>Chat
          </h1>
          <p className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.3em] mt-2">
            Configure agent persona and execute natural language operations
          </p>
        </div>
        
        <div className="flex items-center gap-8">
          <Stat label="Active Engine" value="Gemini 2.0" icon={<Zap size={10} className="text-amber-500" />} />
          <Stat label="Security" value="Encrypted" icon={<ShieldCheck size={10} className="text-emerald-500" />} />
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <ChatInterface />
      </motion.div>
    </main>
  );
}

function Stat({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="text-right">
      <div className="flex items-center justify-end gap-2 mb-1">
        {icon}
        <span className="text-[8px] font-black text-zinc-400 dark:text-zinc-600 uppercase tracking-widest">{label}</span>
      </div>
      <p className="text-[11px] font-black text-zinc-900 dark:text-white uppercase tracking-tight">{value}</p>
    </div>
  );
}
