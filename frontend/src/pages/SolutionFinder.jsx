import { useState, useMemo, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  Search,
  Sparkles,
  Copy,
  Check,
  ExternalLink,
  Clock,
  Gauge,
  DollarSign,
  Lightbulb,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  X,
  BookOpen,
  PlayCircle,
  Compass,
  ListChecks,
  Wand2,
} from "lucide-react";
import { findTasks, allExamples, getTaskBySlug } from "@/lib/taskMatcher";

export default function SolutionFinder() {
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState(null);
  const inputRef = useRef(null);
  const resultRef = useRef(null);

  const examples = allExamples();

  const { top, others } = useMemo(() => findTasks(query), [query]);

  const active = activeSlug
    ? getTaskBySlug(activeSlug)
    : top || null;

  useEffect(() => {
    setActiveSlug(null);
  }, [query]);

  useEffect(() => {
    if (active && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [active?.slug]); // eslint-disable-line react-hooks/exhaustive-deps

  const pickExample = (text) => {
    setQuery(text);
    setActiveSlug(null);
    inputRef.current?.focus();
  };

  const clear = () => {
    setQuery("");
    setActiveSlug(null);
    inputRef.current?.focus();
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
            Describe a task in your own words. We’ll match you with the best AI
            tool, a step-by-step workflow, and a ready-to-copy starter prompt.
          </p>

          {/* SEARCH INPUT */}
          <div
            className="pag-fade-up mt-10 relative"
            style={{ animationDelay: "260ms" }}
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
                  onClick={() => pickExample(ex)}
                  data-testid={`solution-example-${ex.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
                  className="px-4 py-2 rounded-full text-sm border bg-white/[0.03] border-white/10 text-zinc-300 hover:border-[#66E6D4]/50 hover:text-white transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <div ref={resultRef}>
        {query && !active && (
          <NoResults query={query} onPickExample={pickExample} examples={examples} />
        )}

        {active && (
          <TaskResult
            task={active}
            others={
              activeSlug
                ? // If user clicked a related task, refresh 'others' relative to current query top
                  [top, ...others].filter(
                    (t) => t && t.slug !== active.slug
                  )
                : others
            }
            onPickOther={(slug) => setActiveSlug(slug)}
          />
        )}

        {!query && (
          <BrowseAll examples={examples} onPickExample={pickExample} />
        )}
      </div>
    </div>
  );
}

/* ---------- RESULT PAGE ---------- */

function TaskResult({ task, others, onPickOther }) {
  return (
    <section
      className="max-w-6xl mx-auto px-6 lg:px-10 pb-24"
      data-testid="solution-finder-result"
    >
      {/* Task header */}
      <div className="pag-card p-8 md:p-10 pag-fade-up" data-testid="solution-task-header">
        <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-3">
          {task.category} · Best AI approach
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          {task.title}
        </h2>
        <p className="mt-3 text-base text-zinc-400 leading-relaxed max-w-3xl">
          {task.shortDescription}
        </p>
      </div>

      {/* Best AI Tool */}
      <SectionHeader icon={Sparkles} label="Best AI tool" />
      <BestToolCard tool={task.bestTool} />

      {/* Workflow */}
      <SectionHeader icon={ListChecks} label="Step-by-step workflow" />
      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
        data-testid="solution-workflow"
      >
        {task.workflow.map((step, i) => (
          <div
            key={i}
            className="pag-card p-6 flex gap-4 pag-fade-up"
            style={{ animationDelay: `${i * 40}ms` }}
            data-testid={`solution-workflow-step-${i + 1}`}
          >
            <div className="shrink-0 h-10 w-10 rounded-full bg-[#66E6D4]/10 border border-[#66E6D4]/30 flex items-center justify-center text-[#66E6D4] text-sm font-semibold mono">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div>
              <div className="text-base font-semibold text-white mb-1.5">
                {step.title}
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {step.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Starter prompt */}
      <SectionHeader icon={Wand2} label="Starter prompt" />
      <StarterPromptCard prompt={task.starterPrompt} taskSlug={task.slug} />

      {/* Tips */}
      <SectionHeader icon={Lightbulb} label="Beginner tips" />
      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        data-testid="solution-tips"
      >
        {task.tips.map((tip, i) => (
          <div
            key={i}
            className="pag-card p-5 flex gap-3"
            data-testid={`solution-tip-${i + 1}`}
          >
            <div className="shrink-0 mt-0.5">
              <Lightbulb size={16} className="text-[#66E6D4]" />
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">{tip}</p>
          </div>
        ))}
      </div>

      {/* Common Mistakes */}
      <SectionHeader icon={AlertTriangle} label="Common mistakes" />
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        data-testid="solution-mistakes"
      >
        {task.commonMistakes.map((m, i) => (
          <div
            key={i}
            className="pag-card p-6 border-t-2 pag-fade-up"
            style={{
              borderTopColor: "rgba(255, 168, 76, 0.55)",
              animationDelay: `${i * 60}ms`,
            }}
            data-testid={`solution-mistake-${i + 1}`}
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={15} className="text-[#FFA84C]" />
              <div className="text-[11px] uppercase tracking-[0.18em] text-[#FFA84C] font-semibold">
                Mistake {i + 1}
              </div>
            </div>
            <div className="text-base font-semibold text-white mb-2">
              {m.title}
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {m.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Related learning */}
      <SectionHeader icon={BookOpen} label="Related learning" />
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        data-testid="solution-related"
      >
        <RelatedCard
          icon={BookOpen}
          label="Tutorial"
          title={task.related?.tutorial?.title || "Tutorial coming soon"}
          placeholder={task.related?.tutorial?.placeholder !== false}
          testid="related-tutorial"
        />
        <RelatedCard
          icon={PlayCircle}
          label="YouTube video"
          title={task.related?.video?.title || "Video coming soon"}
          placeholder={task.related?.video?.placeholder !== false}
          testid="related-video"
          to="/learn"
        />
        <RelatedCard
          icon={Compass}
          label="Workflow"
          title={
            task.related?.workflow
              ? "Open the full step-by-step workflow"
              : "Workflow coming soon"
          }
          placeholder={!task.related?.workflow}
          testid="related-workflow"
          to={
            task.related?.workflow
              ? `/workflows/${task.related.workflow}`
              : null
          }
        />
      </div>

      {/* Other tasks */}
      {others.length > 0 && (
        <>
          <SectionHeader icon={Search} label="Other tasks you might mean" />
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            data-testid="solution-others"
          >
            {others.slice(0, 6).map((t) => (
              <button
                key={t.slug}
                onClick={() => onPickOther(t.slug)}
                data-testid={`solution-other-${t.slug}`}
                className="pag-card group p-5 text-left"
              >
                <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-2">
                  {t.category}
                </div>
                <div className="text-base font-semibold text-white mb-1 group-hover:text-[#66E6D4] transition-colors">
                  {t.title}
                </div>
                <div className="text-xs text-zinc-500 leading-relaxed">
                  {t.shortDescription}
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

/* ---------- SUB COMPONENTS ---------- */

function SectionHeader({ icon: Icon, label }) {
  return (
    <div className="mt-14 mb-5 flex items-center gap-2">
      <div className="h-8 w-8 rounded-lg bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center">
        <Icon size={14} className="text-[#66E6D4]" />
      </div>
      <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-400 font-semibold">
        {label}
      </div>
    </div>
  );
}

function BestToolCard({ tool }) {
  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noreferrer"
      className="pag-card group p-7 md:p-8 flex flex-col md:flex-row items-start gap-6 pag-fade-up"
      data-testid="solution-best-tool"
    >
      <div className="shrink-0 h-14 w-14 rounded-2xl bg-[#66E6D4]/10 border border-[#66E6D4]/30 flex items-center justify-center">
        <Sparkles size={22} className="text-[#66E6D4]" />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="text-xl font-semibold text-white tracking-tight">
            {tool.name}
          </div>
          <ExternalLink
            size={14}
            className="text-zinc-500 group-hover:text-[#66E6D4] transition-colors"
          />
        </div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mt-1">
          {tool.vendor}
        </div>
        <p className="mt-4 text-sm text-zinc-300 leading-relaxed max-w-2xl">
          {tool.why}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <MetaChip
            icon={Gauge}
            label="Difficulty"
            value={tool.difficulty}
            testid="tool-difficulty"
          />
          <MetaChip
            icon={DollarSign}
            label="Pricing"
            value={tool.pricing}
            testid="tool-pricing"
          />
          <MetaChip
            icon={Clock}
            label="Time to first result"
            value="Under 5 min"
            testid="tool-time"
          />
        </div>
      </div>
    </a>
  );
}

function MetaChip({ icon: Icon, label, value, testid }) {
  return (
    <span
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-zinc-300"
      data-testid={`solution-${testid}`}
    >
      <Icon size={12} className="text-[#66E6D4]" />
      <span className="text-zinc-500 uppercase tracking-wider text-[10px] font-semibold">
        {label}:
      </span>
      <span className="font-medium text-white">{value}</span>
    </span>
  );
}

function StarterPromptCard({ prompt, taskSlug }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      toast.success("Prompt copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.error("Could not copy — select and copy manually");
    }
  };

  return (
    <div className="pag-card p-6 md:p-7" data-testid="solution-starter-prompt">
      <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-1">
            Ready-to-use prompt
          </div>
          <div className="text-sm text-zinc-400">
            Paste this into your AI tool as a starting point. Personalize the
            bracketed sections.
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={copy}
            data-testid="solution-copy-prompt"
            className="pag-btn-secondary px-4 py-2 text-xs inline-flex items-center gap-2"
          >
            {copied ? (
              <>
                <Check size={13} className="text-[#66E6D4]" /> Copied
              </>
            ) : (
              <>
                <Copy size={13} /> Copy
              </>
            )}
          </button>
          <Link
            to="/prompt-lab"
            data-testid={`solution-open-in-lab-${taskSlug}`}
            className="pag-btn-secondary px-4 py-2 text-xs inline-flex items-center gap-2"
          >
            <Wand2 size={13} className="text-[#66E6D4]" /> Refine in Lab
          </Link>
        </div>
      </div>
      <pre
        className="mono text-[13px] leading-relaxed text-zinc-200 whitespace-pre-wrap bg-black/40 border border-white/[0.06] rounded-xl p-5 overflow-auto max-h-[420px]"
        data-testid="solution-starter-prompt-text"
      >
        {prompt}
      </pre>
    </div>
  );
}

function RelatedCard({ icon: Icon, label, title, placeholder, testid, to }) {
  const inner = (
    <>
      <div className="flex items-center justify-between mb-4">
        <div className="h-10 w-10 rounded-xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center">
          <Icon size={16} className="text-[#66E6D4]" />
        </div>
        <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-semibold">
          {label}
        </span>
      </div>
      <div className="text-base font-medium text-white leading-snug mb-2">
        {title}
      </div>
      {placeholder && (
        <div className="text-[11px] uppercase tracking-[0.18em] text-zinc-600 font-semibold">
          Coming soon
        </div>
      )}
    </>
  );

  const cls = `pag-card group p-6 block ${
    placeholder ? "opacity-70 cursor-not-allowed pointer-events-none" : ""
  }`;

  if (!placeholder && to) {
    return (
      <Link to={to} className={cls} data-testid={`solution-${testid}`}>
        {inner}
      </Link>
    );
  }

  return (
    <div className={cls} data-testid={`solution-${testid}`}>
      {inner}
    </div>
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
          No match yet for "{query}"
        </div>
        <p className="text-sm text-zinc-400 max-w-md mx-auto">
          Our task library is growing every week. Try one of the examples
          below, or rephrase your task in simpler words.
        </p>
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          {examples.map((ex) => (
            <button
              key={ex}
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
            onClick={() => onPickExample(ex)}
            data-testid={`solution-browse-${ex.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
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
