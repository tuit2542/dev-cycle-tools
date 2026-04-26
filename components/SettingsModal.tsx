"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Moon, Sun, Trash2, ShieldCheck } from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { createPortal } from "react-dom";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleClearHistory = async () => {
    if (!confirm("Are you sure you want to clear all history? This action cannot be undone.")) return;
    setIsClearing(true);
    try {
      const res = await fetch("/api/history/clear", { method: "POST" });
      if (res.ok) {
        alert("History cleared successfully!");
        window.location.reload();
      }
    } catch (err) {
      alert("Failed to clear history.");
    } finally {
      setIsClearing(false);
    }
  };

  if (!mounted) return null;

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-card rounded-[2.5rem] border border-border-custom shadow-2xl z-[9999] overflow-hidden"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight uppercase italic flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                    <ShieldCheck className="text-blue-500" size={20} />
                  </div>
                  System Settings
                </h2>
                <button onClick={onClose} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                  <X size={20} className="text-zinc-400" />
                </button>
              </div>

              <div className="space-y-8">
                {/* Theme Toggle */}
                <div className="flex items-center justify-between p-6 bg-zinc-50 dark:bg-zinc-950 rounded-3xl border border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                      {theme === "dark" ? <Moon className="text-amber-500" size={18} /> : <Sun className="text-amber-500" size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-tight">Appearance</p>
                      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{theme === "dark" ? "Dark Mode Active" : "Light Mode Active"}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="w-14 h-8 bg-zinc-200 dark:bg-zinc-800 rounded-full relative p-1 transition-colors"
                  >
                    <motion.div
                      animate={{ x: theme === "dark" ? 24 : 0 }}
                      className="w-6 h-6 bg-white dark:bg-blue-500 rounded-full shadow-lg"
                    />
                  </button>
                </div>

                {/* Clear History */}
                <div className="flex items-center justify-between p-6 bg-zinc-50 dark:bg-zinc-950 rounded-3xl border border-zinc-100 dark:border-zinc-800 group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center border border-red-500/20 group-hover:bg-red-500 group-hover:text-white transition-all">
                      <Trash2 size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-tight">Data Management</p>
                      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Clear all activity logs</p>
                    </div>
                  </div>
                  <button
                    onClick={handleClearHistory}
                    disabled={isClearing}
                    className="px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-red-500/20"
                  >
                    {isClearing ? "Clearing..." : "Clear Now"}
                  </button>
                </div>

                {/* About */}
                <div className="pt-4 text-center">
                  <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-2">FullCycleDev v2.0.4 - Principal Edition</p>
                  <p className="text-[9px] text-zinc-600 font-bold">Powered by Google Gemini & Antigravity Intelligence</p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
