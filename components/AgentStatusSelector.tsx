"use client";

const levels = [
  { id: "junior", label: "Jr", title: "Junior Assistant" },
  { id: "senior", label: "Sr", title: "Senior Architect" },
  { id: "principal", label: "Pr", title: "Principal Engineer" },
];

interface AgentStatusSelectorProps {
  selectedId: string;
  onSelect: (id: string) => void;
  compact?: boolean;
}

export default function AgentStatusSelector({ selectedId, onSelect, compact }: AgentStatusSelectorProps) {
  return (
    <div className={`flex items-center bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-1 rounded-xl shadow-inner ${compact ? 'h-10' : ''}`}>
      {levels.map((level) => (
        <button
          key={level.id}
          onClick={() => onSelect(level.id)}
          title={level.title}
          className={`relative px-4 h-full rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
            selectedId === level.id 
            ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm border border-zinc-200 dark:border-zinc-700" 
            : "text-zinc-400 dark:text-zinc-600 hover:text-zinc-600 dark:hover:text-zinc-400"
          }`}
        >
          {level.label}
          {selectedId === level.id && (
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-zinc-950 dark:bg-white rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
}
