import { useMemo, useState } from "react";
import workflows from "@/data/workflows.json";
import WorkflowCard from "@/components/WorkflowCard";
import { Search } from "lucide-react";

const DIFFICULTIES = ["All", "Beginner", "Intermediate"];

export default function Workflows() {
  const [q, setQ] = useState("");
  const [difficulty, setDifficulty] = useState("All");

  const filtered = useMemo(() => {
    return workflows.filter((w) => {
      const matchQ =
        !q ||
        w.title.toLowerCase().includes(q.toLowerCase()) ||
        w.description.toLowerCase().includes(q.toLowerCase()) ||
        w.tools.some((t) => t.toLowerCase().includes(q.toLowerCase()));
      const matchD =
        difficulty === "All" || w.difficulty === difficulty;
      return matchQ && matchD;
    });
  }, [q, difficulty]);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16" data-testid="workflows-page">
      <div className="max-w-3xl">
        <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-4">
          Practical Playbooks
        </div>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white"
          data-testid="workflows-title"
        >
          Do real things with AI —{" "}
          <span className="text-zinc-500">step by step.</span>
        </h1>
        <p className="mt-5 text-lg text-zinc-400 leading-relaxed">
          Six battle-tested workflows that combine the right tools in the
          right order. Pick one, follow along, and get the outcome —
          without guessing which model to open.
        </p>
      </div>

      {/* Search + Filter */}
      <div className="mt-12 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search workflows or tools…"
            className="pag-input w-full pl-11 pr-4 py-3 text-sm"
            data-testid="workflows-search-input"
          />
        </div>
        <div className="flex gap-2" data-testid="workflows-difficulty-filter">
          {DIFFICULTIES.map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              data-testid={`difficulty-${d.toLowerCase()}`}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-colors border ${
                difficulty === d
                  ? "bg-[#66E6D4] text-[#071a17] border-[#66E6D4]"
                  : "bg-white/[0.03] text-zinc-300 border-white/10 hover:border-[#66E6D4]/40"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div
          className="mt-16 pag-card p-14 text-center"
          data-testid="workflows-empty-state"
        >
          <div className="text-zinc-400">
            No workflows match your filters. Try clearing the search.
          </div>
        </div>
      ) : (
        <div
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-testid="workflows-grid"
        >
          {filtered.map((w, i) => (
            <WorkflowCard key={w.slug} workflow={w} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
