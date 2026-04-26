import TestGenerator from "@/components/TestGenerator";

export default function DevCyclePage() {
  return (
    <main className="p-10 max-w-7xl mx-auto space-y-12 transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-zinc-100 dark:border-zinc-800 pb-10">
        <div>
          <h1 className="text-3xl font-black text-zinc-950 dark:text-white uppercase tracking-tighter italic">
            Dev<span className="text-zinc-300 dark:text-zinc-700">.</span>Cycle
          </h1>
          <p className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.3em] mt-2">Plan, implement, and analyze code changes</p>
        </div>
      </div>
      
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <TestGenerator initialMode="dev" />
      </div>
    </main>
  );
}
