import { useState, useMemo, useRef, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Search,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  X,
} from "lucide-react";
import { findTasks, allExamples, allTasks } from "@/lib/taskMatcher";
import { useSeo } from "@/hooks/useSeo";
import {
  siteOrigin,
  buildWebSiteJsonLd,
  buildOrganizationJsonLd,
} from "@/lib/seoHelpers";

export default function SolutionFinder() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const examples = allExamples();

  const { top, others } = useMemo(() => findTasks(query), [query]);
  const matches = useMemo(() => {
    if (!query.trim()) return [];
    return [top, ...others].filter(Boolean);
  }, [query, top, others]);

  useSeo({
    title: "AI Solution Finder — find the right AI tool for any task | Practical AI Guide",
    description:
      "Describe a task in plain English and get the best AI tool, a step-by-step workflow, tips, and a ready-to-use prompt. Free, no login.",
    canonical: `${siteOrigin()}/solution-finder`,
    jsonLd: [buildWebSiteJsonLd(), buildOrganizationJsonLd()],
  });

  // Keep the ?q=... in the URL in sync with the input, but debounced.
  useEffect(() => {
    const t = setTimeout(() => {
      if (query) setSearchParams({ q: query }, { replace: true });
      else if (searchParams.get("q"))
        setSearchParams({}, { replace: true });
    }, 200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const pickExample = (text) => {
    // Try exact title/slug match first
    const norm = text.toLowerCase().trim();
    const exact = allTasks().find(
      (t) => t.title.toLowerCase() === norm || t.slug === norm
    );
    if (exact) {
      navigate(`/solution-finder/${exact.slug}`);
      return;
    }
    // Fall back to the keyword matcher — it handles rewordings like
    // "Analyze Excel" -> "Analyze Excel data".
    const best = findTasks(text).top;
    if (best) {
      navigate(`/solution-finder/${best.slug}`);
      return;
    }
    // Nothing matched: populate the input for the user to refine.
    setQuery(text);
    inputRef.current?.focus();
  };

  const clear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  const openTop = () => {
    if (top) navigate(`/solution-finder/${top.slug}`);
  };

  return (
    <div data-testid="solution-finder-page">
      {/* SEARCH HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pag-grid-bg" aria-hidden />
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, rgba(102,230,212,0.14) 0%, rgba(102,230,212,0) 60%)",
          }}
          aria-hidden
        />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 pt-16 pb-14">
          <div
            className="pag-fade-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md"
            data-testid="solution-finder-badge"
          >
            <Sparkles size={12} className="text-[#66E6D4]" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-300 font-semibold">
              AI Solution Finder
            </span>
          </div>

          <h1
            className="pag-fade-up mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white max-w-3xl"
            style={{ animationDelay: "120ms" }}
            data-testid="solution-finder-title"
          >
            What do you want to{" "}
            <span className="text-[#66E6D4]">accomplish</span> today?
          </h1>

          <p
            className="pag-fade-up mt-5 text-lg text-zinc-400 leading-relaxed max-w-2xl"
            style={{ animationDelay: "200ms" }}
          >
            Describe a task in your own words. We&rsquo;ll match you with the
            best AI tool, a step-by-step workflow, and a ready-to-copy starter
            prompt.
          </p>

          {/* SEARCH INPUT */}
          <form
            className="pag-fade-up mt-10 relative"
            style={{ animationDelay: "260ms" }}
            onSubmit={(e) => {
              e.preventDefault();
              openTop();
            }}
          >
            <div className="relative">
              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What do you want to accomplish today?"
                className="pag-input w-full pl-14 pr-14 py-5 text-base sm:text-lg"
                data-testid="solution-finder-input"
                autoFocus
              />
              {query && (
                <button
                  type="button"
                  onClick={clear}
                  data-testid="solution-finder-clear"
                  className="absolute right-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full flex items-center justify-center text-zinc-500 hover:text-white hover:bg-white/[0.06] transition-colors"
                  aria-label="Clear"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* EXAMPLES */}
            <div
              className="mt-6 flex flex-wrap gap-2"
              data-testid="solution-finder-examples"
            >
              <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mr-1 self-center">
                Try
              </span>
              {examples.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => pickExample(ex)}
                  data-testid={`solution-example-${slugify(ex)}`}
                  className="px-4 py-2 rounded-full text-sm border bg-white/[0.03] border-white/10 text-zinc-300 hover:border-[#66E6D4]/50 hover:text-white transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>
          </form>
        </div>
      </section>

      {/* RESULT LIST */}
      {query.trim() ? (
        matches.length > 0 ? (
          <MatchesList matches={matches} />
        ) : (
          <NoResults query={query} onPickExample={pickExample} examples={examples} />
        )
      ) : (
        <BrowseAll examples={examples} onPickExample={pickExample} />
      )}
    </div>
  );
}

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

function MatchesList({ matches }) {
  return (
    <section
      className="max-w-6xl mx-auto px-6 lg:px-10 pb-24"
      data-testid="solution-matches"
    >
      <div className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-6">
        {matches.length} matching {matches.length === 1 ? "task" : "tasks"}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {matches.map((t, i) => (
          <Link
            key={t.slug}
            to={`/solution-finder/${t.slug}`}
            data-testid={`solution-match-${t.slug}`}
            className="pag-card group p-6 flex flex-col pag-fade-up"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="h-10 w-10 rounded-xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center">
                <Sparkles size={16} className="text-[#66E6D4]" />
              </div>
              <ArrowUpRight
                size={16}
                className="text-zinc-500 group-hover:text-[#66E6D4] transition-colors"
              />
            </div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-1.5">
              {t.category}
            </div>
            <div className="text-lg font-semibold text-white tracking-tight mb-2">
              {t.title}
            </div>
            <div className="text-sm text-zinc-400 leading-relaxed flex-1 mb-4">
              {t.shortDescription}
            </div>
            <div className="inline-flex items-center gap-1.5 text-sm text-[#66E6D4] font-medium">
              Open the guide
              <ArrowRight size={13} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function NoResults({ query, onPickExample, examples }) {
  return (
    <section
      className="max-w-3xl mx-auto px-6 lg:px-10 pb-24"
      data-testid="solution-no-results"
    >
      <div className="pag-card p-10 text-center">
        <div className="h-14 w-14 mx-auto rounded-2xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center mb-5">
          <Search size={22} className="text-[#66E6D4]" />
        </div>
        <div className="text-xl font-semibold text-white mb-2">
          No match yet for &ldquo;{query}&rdquo;
        </div>
        <p className="text-sm text-zinc-400 max-w-md mx-auto">
          Our task library is growing every week. Try one of the examples
          below, or rephrase your task in simpler words.
        </p>
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          {examples.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => onPickExample(ex)}
              className="px-4 py-2 rounded-full text-sm border bg-white/[0.03] border-white/10 text-zinc-300 hover:border-[#66E6D4]/50 hover:text-white transition-colors"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrowseAll({ examples, onPickExample }) {
  return (
    <section
      className="max-w-6xl mx-auto px-6 lg:px-10 pb-24"
      data-testid="solution-browse-all"
    >
      <div className="mt-4 flex items-end justify-between mb-8 flex-wrap gap-3">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-3">
            Browse all tasks
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            Or start with a curated one.
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {examples.map((ex, i) => (
          <button
            key={ex}
            type="button"
            onClick={() => onPickExample(ex)}
            data-testid={`solution-browse-${slugify(ex)}`}
            className="pag-card group p-6 text-left pag-fade-up"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="h-10 w-10 rounded-xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center">
                <Sparkles size={16} className="text-[#66E6D4]" />
              </div>
              <ArrowUpRight
                size={16}
                className="text-zinc-500 group-hover:text-[#66E6D4] transition-colors"
              />
            </div>
            <div className="text-lg font-semibold text-white tracking-tight mb-1">
              {ex}
            </div>
            <div className="inline-flex items-center gap-1.5 text-sm text-[#66E6D4] font-medium mt-3">
              Show me how
              <ArrowRight size={13} />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
