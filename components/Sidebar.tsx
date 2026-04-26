"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  ShieldAlert, 
  History, 
  Zap,
  Cpu,
  Sun,
  Moon,
  MessageSquare
} from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Zap, label: "Dev Cycle", href: "/dev-cycle" },
  { icon: ShieldAlert, label: "Security", href: "/security" },
  { icon: MessageSquare, label: "Autonomous Chat", href: "/chat" },
  { icon: History, label: "History", href: "/history" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <aside className="w-64 h-screen sticky top-0 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 flex flex-col z-50 transition-colors duration-300">
      {/* Brand */}
      <div className="p-8 pb-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-zinc-950 dark:bg-white rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
            <Cpu className="text-white dark:text-zinc-950" size={18} />
          </div>
          <span className="text-sm font-black uppercase tracking-tighter text-zinc-900 dark:text-white">
            FullCycle<span className="text-zinc-400">.</span>Dev
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-[11px] font-black uppercase tracking-widest transition-all ${
                isActive 
                ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-lg" 
                : "text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
              }`}>
                <item.icon size={16} strokeWidth={2.5} />
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Theme Toggle & Status */}
      <div className="p-6 border-t border-zinc-100 dark:border-zinc-900 space-y-4">
        {mounted && (
          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="w-full flex items-center justify-between px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:border-zinc-400 dark:hover:border-zinc-600 transition-all group"
          >
            <div className="flex items-center gap-3">
              {resolvedTheme === "dark" ? <Moon size={14} className="text-zinc-400" /> : <Sun size={14} className="text-amber-500" />}
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-white">
                {resolvedTheme === "dark" ? "Dark Mode" : "Light Mode"}
              </span>
            </div>
            <div className="w-8 h-4 bg-zinc-200 dark:bg-zinc-800 rounded-full relative p-1 transition-colors">
               <div className={`w-2 h-2 rounded-full bg-zinc-500 dark:bg-zinc-400 transition-all ${resolvedTheme === 'dark' ? 'translate-x-4' : 'translate-x-0'}`} />
            </div>
          </button>
        )}

        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">System Operational</span>
          </div>
          <span className="text-[9px] font-mono text-zinc-300 dark:text-zinc-700">v2.4</span>
        </div>
      </div>
    </aside>
  );
}
