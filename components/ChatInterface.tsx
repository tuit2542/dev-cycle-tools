"use client";

import { useState, useRef, useEffect } from "react";
import {
  Send,
  Bot,
  User,
  Settings2,
  Trash2,
  Sparkles,
  ChevronRight,
  Terminal,
  Cpu,
  Zap,
  Info,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ModelSelector from "./ModelSelector";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
}

export default function ChatInterface({ isFloating = false }: { isFloating?: boolean }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [systemInstruction, setSystemInstruction] = useState("You are an expert full-stack developer assistant for FullCycle.Dev. You provide precise, high-performance code solutions using Next.js 16, Tailwind v4, and React 19.");
  const [selectedModel, setSelectedModel] = useState("gemini-3-flash");
  const [showConfig, setShowConfig] = useState(true);
  const [savedPersonas, setSavedPersonas] = useState<{ name: string, content: string }[]>([]);
  const [newPersonaName, setNewPersonaName] = useState("");

  const scrollRef = useRef<HTMLDivElement>(null);

  // Load saved personas on mount
  useEffect(() => {
    const saved = localStorage.getItem("fullcycle_personas");
    if (saved) {
      setSavedPersonas(JSON.parse(saved));
    } else {
      // Default personas
      const defaults = [
        { name: "Full-Stack Expert", content: "You are an expert full-stack developer assistant for FullCycle.Dev. You provide precise, high-performance code solutions using Next.js 16, Tailwind v4, and React 19." },
        { name: "Security Audit", content: "You are a senior security researcher. Focus on identifying vulnerabilities, logic flaws, and recommending military-grade security patches." }
      ];
      setSavedPersonas(defaults);
      localStorage.setItem("fullcycle_personas", JSON.stringify(defaults));
    }
  }, []);

  const savePersona = () => {
    if (!newPersonaName.trim()) return;
    const updated = [...savedPersonas, { name: newPersonaName, content: systemInstruction }];
    setSavedPersonas(updated);
    localStorage.setItem("fullcycle_personas", JSON.stringify(updated));
    setNewPersonaName("");
  };

  const deletePersona = (name: string) => {
    const updated = savedPersonas.filter(p => p.name !== name);
    setSavedPersonas(updated);
    localStorage.setItem("fullcycle_personas", JSON.stringify(updated));
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: Date.now()
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "system", content: systemInstruction },
            ...updatedMessages
          ].map(m => ({ role: m.role, content: m.content })),
          modelId: selectedModel
        })
      });

      const data = await response.json();

      if (data.error) {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "system",
          content: `Error: ${data.error}`,
          timestamp: Date.now()
        };
        setMessages(prev => [...prev, errorMessage]);
      } else if (data.content) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.content,
          timestamp: Date.now()
        };
        setMessages(prev => [...prev, assistantMessage]);
      }
    } catch (error: any) {
      console.error("Chat error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "system",
        content: `Network Error: ${error.message || "Failed to connect to the server."}`,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    if (confirm("Are you sure you want to clear this conversation?")) {
      setMessages([]);
    }
  };

  return (
    <div className={`flex ${isFloating ? 'h-[70vh]' : 'h-[calc(100vh-180px)]'} bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 ${isFloating ? 'rounded-3xl' : 'rounded-[2.5rem]'} overflow-hidden shadow-2xl transition-all duration-500`}>

      {/* Configuration Sidebar (Google AI Studio Style) */}
      <AnimatePresence>
        {showConfig && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: isFloating ? 280 : 340, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="border-r border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/30 flex flex-col shrink-0"
          >
            <div className={`${isFloating ? 'p-4 space-y-6' : 'p-8 space-y-10'} overflow-y-auto flex-1 custom-scrollbar`}>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-black text-zinc-900 dark:text-white uppercase tracking-widest">
                  <Settings2 size={14} className="text-zinc-400" />
                  System Instructions
                </div>
                <div className="relative group">
                  <textarea
                    value={systemInstruction}
                    onChange={(e) => setSystemInstruction(e.target.value)}
                    placeholder="Define role and behavior..."
                    className={`w-full ${isFloating ? 'h-32' : 'h-48'} bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 text-[12px] font-medium text-zinc-600 dark:text-zinc-400 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-700 transition-all shadow-inner resize-none leading-relaxed`}
                  />
                  <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-100 transition-opacity">
                    <Info size={12} />
                  </div>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newPersonaName}
                    onChange={(e) => setNewPersonaName(e.target.value)}
                    placeholder="Expert Name..."
                    className="flex-1 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-[10px] font-bold outline-none focus:border-zinc-400 dark:focus:border-zinc-700"
                  />
                  <button
                    onClick={savePersona}
                    disabled={!newPersonaName.trim()}
                    className="px-4 py-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 disabled:opacity-30 transition-all"
                  >
                    Save
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-black text-zinc-900 dark:text-white uppercase tracking-widest">
                  <Sparkles size={14} className="text-amber-500" />
                  Persona Library
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {savedPersonas.map((p) => (
                    <div
                      key={p.name}
                      className={`group flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${systemInstruction === p.content
                        ? "bg-zinc-950 dark:bg-white border-zinc-950 dark:border-white shadow-lg"
                        : "bg-white dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                        }`}
                      onClick={() => setSystemInstruction(p.content)}
                    >
                      <div className="flex items-center gap-3">
                        <Bot size={14} className={systemInstruction === p.content ? "text-zinc-400" : "text-zinc-400"} />
                        <span className={`text-[10px] font-black uppercase tracking-tight ${systemInstruction === p.content ? "text-white dark:text-zinc-950" : "text-zinc-600 dark:text-zinc-400"
                          }`}>
                          {p.name}
                        </span>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); deletePersona(p.name); }}
                        className={`opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500 hover:text-white rounded-md transition-all ${systemInstruction === p.content ? "text-zinc-500" : "text-zinc-400"
                          }`}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-black text-zinc-900 dark:text-white uppercase tracking-widest">
                  <Cpu size={14} className="text-zinc-400" />
                  Compute Model
                </div>
                <ModelSelector selectedId={selectedModel} onSelect={setSelectedModel} compact />
              </div>
            </div>

            <div className="mt-auto p-8 border-t border-zinc-100 dark:border-zinc-900">
              <button
                onClick={clearChat}
                className="w-full flex items-center justify-center gap-2 py-4 bg-zinc-100 dark:bg-zinc-900 hover:bg-red-50 dark:hover:bg-red-950/30 text-zinc-500 hover:text-red-500 rounded-2xl transition-all text-[11px] font-black uppercase tracking-widest"
              >
                <Trash2 size={16} />
                Reset Session
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative min-w-0">

        {/* Chat Header */}
        <div className={`${isFloating ? 'px-6 py-4' : 'px-10 py-6'} border-b border-zinc-100 dark:border-zinc-900 flex items-center justify-between bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl z-10`}>
          <div className="flex items-center gap-5">
            <button
              onClick={() => setShowConfig(!showConfig)}
              className={`p-2.5 rounded-xl transition-all ${showConfig ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950' : 'hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-400'}`}
            >
              <Settings2 size={isFloating ? 16 : 20} />
            </button>
            <div>
              <h2 className={`${isFloating ? 'text-[11px]' : 'text-[13px]'} font-black text-zinc-950 dark:text-white uppercase tracking-widest flex items-center gap-3`}>
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Autonomous Terminal
              </h2>
              {!isFloating && <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] mt-1 ml-5">Active Dialogue Session v3.0</p>}
            </div>
          </div>
        </div>

        {/* Messages Stream */}
        <div
          ref={scrollRef}
          className={`flex-1 overflow-auto ${isFloating ? 'p-6 space-y-8' : 'p-10 space-y-12'} scroll-smooth custom-scrollbar`}
        >
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-8 opacity-40">
              <div className={`${isFloating ? 'w-16 h-16' : 'w-24 h-24'} bg-zinc-100 dark:bg-zinc-900 rounded-[2.5rem] flex items-center justify-center`}>
                <Sparkles size={isFloating ? 32 : 48} className="text-zinc-300 dark:text-zinc-700" />
              </div>
              <div>
                <p className={`${isFloating ? 'text-[10px]' : 'text-[12px]'} font-black text-zinc-950 dark:text-white uppercase tracking-[0.5em]`}>System Idle</p>
                {!isFloating && <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mt-3 leading-relaxed max-w-[300px] mx-auto">
                  Waiting for command input. Configure your agent in the sidebar for optimal precision.
                </p>}
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${isFloating ? 'gap-4' : 'gap-8'} ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div className={`${isFloating ? 'w-10 h-10 rounded-xl' : 'w-12 h-12 rounded-[1.25rem]'} flex items-center justify-center shrink-0 border transition-all ${message.role === "user"
                  ? "bg-zinc-950 border-zinc-800 text-white"
                  : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-white shadow-xl"
                  }`}>
                  {message.role === "user" ? <User size={isFloating ? 16 : 20} /> : <Bot size={isFloating ? 16 : 20} />}
                </div>

                <div className={`flex flex-col max-w-[85%] ${message.role === "user" ? "items-end" : "items-start"}`}>
                  <div className={`${isFloating ? 'p-5 rounded-2xl' : 'p-8 rounded-[2rem]'} ${isFloating ? 'text-[13px]' : 'text-[15px]'} leading-relaxed transition-all shadow-sm ${message.role === "user"
                    ? "bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-tr-none"
                    : message.role === "system"
                      ? "bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 rounded-tl-none italic flex items-center gap-2"
                      : "bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-tl-none"
                    }`}>
                    {message.role === "system" && <AlertCircle size={isFloating ? 14 : 16} className="shrink-0" />}

                    <div className="markdown-container prose prose-zinc dark:prose-invert max-w-none prose-sm">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                  <span className={`text-[8px] font-black text-zinc-400 uppercase tracking-widest ${isFloating ? 'mt-2' : 'mt-3'} px-4 opacity-60`}>
                    {message.role.toUpperCase()} • {new Date(message.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </motion.div>
            ))
          )}
          {isLoading && (
            <div className={`flex ${isFloating ? 'gap-4' : 'gap-8'} animate-pulse`}>
              <div className={`${isFloating ? 'w-10 h-10 rounded-xl' : 'w-12 h-12 rounded-[1.25rem]'} bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-300`}>
                <Bot size={isFloating ? 16 : 20} />
              </div>
              <div className={`${isFloating ? 'p-5 rounded-2xl' : 'p-8 rounded-[2rem]'} bg-zinc-50 dark:bg-zinc-900/50 rounded-tl-none w-48`} />
            </div>
          )}
        </div>

        {/* Command Input Area */}
        <div className={`${isFloating ? 'p-6' : 'p-10'} pt-0`}>
          <div className="relative group">
            <div className="absolute inset-0 bg-zinc-900 dark:bg-white rounded-3xl blur-2xl opacity-0 group-focus-within:opacity-10 transition-opacity duration-700" />
            <div className={`relative flex items-center ${isFloating ? 'gap-3' : 'gap-6'} bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 ${isFloating ? 'rounded-2xl p-2' : 'rounded-3xl p-4'} shadow-2xl`}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Enter command..."
                className={`flex-1 bg-transparent ${isFloating ? 'text-sm' : 'text-base'} font-medium text-zinc-900 dark:text-white px-4 outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-700`}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className={`${isFloating ? 'w-10 h-10' : 'w-14 h-14'} bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 ${isFloating ? 'rounded-xl' : 'rounded-2xl'} flex items-center justify-center hover:scale-105 active:scale-95 disabled:bg-zinc-100 dark:disabled:bg-zinc-900 disabled:text-zinc-400 transition-all shadow-xl`}
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-zinc-500 border-t-zinc-950 dark:border-t-white rounded-full animate-spin" />
                ) : (
                  <Send size={isFloating ? 16 : 22} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
