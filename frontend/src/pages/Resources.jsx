import { useMemo, useState } from "react";
import tools from "@/data/tools.json";
import { ExternalLink, Search } from "lucide-react";

export default function Resources() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");

  const filtered = useMemo(() => {
    return tools.tools.filter((t) => {
      const matchQ =
        !q ||
        t.name.toLowerCase().includes(q.toLowerCase()) ||
        t.why.toLowerCase().includes(q.toLowerCase()) ||
        t.vendor.toLowerCase().includes(q.toLowerCase());
      const matchC = cat === "all" || t.category === cat;
      return matchQ && matchC;
    });
  }, [q, cat]);

  return (
    <div
      className="max-w-7xl mx-auto px-6 lg:px-10 py-16"
      data-testid="resources-page"
    >
      <div className="max-w-3xl">
        <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-4">
          Resources
        </div>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white"
          data-testid="resources-title"
        >
          The AI toolkit,{" "}
          <span className="text-zinc-500">honestly reviewed.</span>
        </h1>
        <p className="mt-5 text-lg text-zinc-400 leading-relaxed">
          A short, opinionated list of the AI tools we actually use — with a
          one-line reason why. No affiliate links, no lock-in.
        </p>
      </div>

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
            placeholder="Search tools or vendors…"
            className="pag-input w-full pl-11 pr-4 py-3 text-sm"
            data-testid="resources-search-input"
          />
        </div>
        <div
          className="flex flex-wrap gap-2"
          data-testid="resources-category-filter"
        >
          <FilterBtn active={cat === "all"} onClick={() => setCat("all")} testid="cat-all">
            All
          </FilterBtn>
          {tools.categories.map((c) => (
            <FilterBtn
              key={c.id}
              active={cat === c.id}
              onClick={() => setCat(c.id)}
              testid={`cat-${c.id}`}
            >
              {c.name}
            </FilterBtn>
          ))}
        </div>
      </div>

      {cat !== "all" && (
        <div
          className="mt-8 text-sm text-zinc-400 max-w-2xl"
          data-testid="resources-category-description"
        >
          {tools.categories.find((c) => c.id === cat)?.description}
        </div>
      )}

      {filtered.length === 0 ? (
        <div
          className="mt-16 pag-card p-14 text-center text-zinc-400"
          data-testid="resources-empty-state"
        >
          No tools match your filters.
        </div>
      ) : (
        <div
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-testid="resources-grid"
        >
          {filtered.map((t) => {
            const cat = tools.categories.find((c) => c.id === t.category);
            return (
              <a
                key={t.name}
                href={t.url}
                target="_blank"
                rel="noreferrer"
                className="pag-card group p-7 flex flex-col"
                data-testid={`resource-card-${t.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="flex items-start justify-between mb-5">
                  <span className="pag-chip">{cat?.name}</span>
                  <ExternalLink
                    size={15}
                    className="text-zinc-500 group-hover:text-[#66E6D4] transition-colors"
                  />
                </div>
                <div className="text-lg font-semibold text-white mb-1 tracking-tight">
                  {t.name}
                </div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-4">
                  {t.vendor} · {t.pricing}
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {t.why}
                </p>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FilterBtn({ active, onClick, children, testid }) {
  return (
    <button
      onClick={onClick}
      data-testid={`resources-${testid}`}
      className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-colors border ${
        active
          ? "bg-[#66E6D4] text-[#071a17] border-[#66E6D4]"
          : "bg-white/[0.03] text-zinc-300 border-white/10 hover:border-[#66E6D4]/40"
      }`}
    >
      {children}
    </button>
  );
}
