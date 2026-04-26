"use client";

import { Search, Bell, User, ChevronRight } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 sticky top-0 z-40 px-8 flex items-center justify-between transition-colors duration-300">
      <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
        <span>Project</span>
        <ChevronRight size={12} className="text-zinc-300 dark:text-zinc-700" />
        <span className="text-zinc-900 dark:text-white italic">FullCycleDev Agent</span>
      </div>

      <div className="flex-1 max-w-xl px-12">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-zinc-100 dark:bg-zinc-900 border border-transparent focus:border-zinc-300 dark:focus:border-zinc-700 rounded-lg py-2 pl-10 pr-4 text-xs font-bold text-zinc-900 dark:text-zinc-100 outline-none transition-all placeholder:text-zinc-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
          <Bell size={18} />
        </button>
        <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800" />
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic">Rome Developer</p>
            <p className="text-[8px] font-black text-zinc-400 uppercase">Pro Plan</p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-zinc-950 dark:bg-white flex items-center justify-center">
            <User size={16} className="text-white dark:text-zinc-950" />
          </div>
        </div>
      </div>
    </header>
  );
}
