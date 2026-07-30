import { useMemo } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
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
  BookOpen,
  PlayCircle,
  Compass,
  ListChecks,
  Wand2,
} from "lucide-react";
import { getTaskBySlug, allTasks } from "@/lib/taskMatcher";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useSeo } from "@/hooks/useSeo";
import {
  taskPageTitle,
  taskPageDescription,
  taskUrl,
  buildHowToJsonLd,
  buildFaqJsonLd,
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  relatedTasksForSlug,
} from "@/lib/seoHelpers";

export default function SolutionTask() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const task = getTaskBySlug(slug);

  const breadcrumbItems = useMemo(
    () => [
      { label: "Home", href: "/" },
      { label: "AI Solution Finder", href: "/solution-finder" },
      { label: task ? task.title : "Not found" },
    ],
    [task]
  );

  const related = useMemo(() => (task ? relatedTasksForSlug(task.slug, 4) : []), [task]);

  const jsonLd = useMemo(() => {
    if (!task) return null;
    const items = [
      buildHowToJsonLd(task),
      buildFaqJsonLd(task),
      buildBreadcrumbJsonLd(breadcrumbItems),
      buildOrganizationJsonLd(),
    ].filter(Boolean);
    return items;
  }, [task, breadcrumbItems]);

  useSeo(
    task
      ? {
          title: taskPageTitle(task),
          description: taskPageDescription(task),
          canonical: taskUrl(task.slug),
          ogType: "article",
          jsonLd,
        }
      : {
          title: "Task not found | Practical AI Guide",
          description: "The task you were looking for does not exist yet.",
        }
  );

  if (!task) return <NotFound requestedSlug={slug} navigate={navigate} />;

  return (
    <div data-testid="solution-task-page">
      {/* Breadcrumbs strip */}
      <div className="border-b border-white/[0.06] bg-[#0b0b0b]/60 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-4">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </div>

      <section
        className="max-w-6xl mx-auto px-6 lg:px-10 py-12"
        data-testid="solution-task-content"
      >
        {/* Header */}
        <div className="pag-card p-8 md:p-10 pag-fade-up" data-testid="solution-task-header">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-3">
            {task.category} · Best AI approach
          </div>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.05]"
            data-testid="solution-task-title"
          >
            {task.title}
          </h1>
          <p className="mt-4 text-base text-zinc-400 leading-relaxed max-w-3xl">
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
          data-testid="solution-related-learning"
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

        {/* Related tasks */}
        {related.length > 0 && (
          <>
            <SectionHeader icon={Search} label="Related tasks" />
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
              data-testid="solution-related-tasks"
            >
              {related.map((t) => (
                <Link
                  key={t.slug}
                  to={`/solution-finder/${t.slug}`}
                  data-testid={`related-task-${t.slug}`}
                  className="pag-card group p-5 flex flex-col"
                >
                  <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-2">
                    {t.category}
                  </div>
                  <div className="text-base font-semibold text-white mb-1 group-hover:text-[#66E6D4] transition-colors">
                    {t.title}
                  </div>
                  <div className="text-xs text-zinc-500 leading-relaxed mb-4 flex-1">
                    {t.shortDescription}
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs text-[#66E6D4] font-medium">
                    Open <ArrowRight size={12} />
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* Back to Solution Finder */}
        <div className="mt-14">
          <Link
            to="/solution-finder"
            data-testid="solution-task-back"
            className="pag-btn-secondary px-5 py-2.5 text-sm inline-flex items-center gap-2"
          >
            <Search size={14} />
            Search another task
          </Link>
        </div>
      </section>
    </div>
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
          <MetaChip icon={Gauge} label="Difficulty" value={tool.difficulty} testid="tool-difficulty" />
          <MetaChip icon={DollarSign} label="Pricing" value={tool.pricing} testid="tool-pricing" />
          <MetaChip icon={Clock} label="Time to first result" value="Under 5 min" testid="tool-time" />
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

/* ---------- 404 STATE ---------- */

function NotFound({ requestedSlug }) {
  const suggestions = allTasks().slice(0, 4);
  return (
    <div data-testid="solution-task-not-found">
      <div className="border-b border-white/[0.06] bg-[#0b0b0b]/60 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "AI Solution Finder", href: "/solution-finder" },
              { label: "Not found" },
            ]}
          />
        </div>
      </div>

      <section className="max-w-3xl mx-auto px-6 lg:px-10 py-20 text-center">
        <div className="h-16 w-16 mx-auto rounded-2xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center mb-6">
          <Search size={26} className="text-[#66E6D4]" />
        </div>
        <h1
          className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.05]"
          data-testid="solution-task-404-title"
        >
          We don&rsquo;t have a task for{" "}
          <span className="text-[#66E6D4] mono text-2xl sm:text-3xl">
            /{requestedSlug}
          </span>{" "}
          — yet.
        </h1>
        <p className="mt-4 text-base text-zinc-400 leading-relaxed max-w-xl mx-auto">
          Our task library is growing every week. Try one of these popular
          tasks, or head back to the search to describe what you need.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {suggestions.map((t) => (
            <Link
              key={t.slug}
              to={`/solution-finder/${t.slug}`}
              data-testid={`solution-404-suggestion-${t.slug}`}
              className="pag-card group p-5"
            >
              <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-2">
                {t.category}
              </div>
              <div className="text-base font-semibold text-white group-hover:text-[#66E6D4] transition-colors">
                {t.title}
              </div>
              <div className="text-xs text-zinc-500 mt-1 leading-relaxed">
                {t.shortDescription}
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/solution-finder"
            data-testid="solution-task-404-back"
            className="pag-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2"
          >
            <Search size={14} />
            Back to AI Solution Finder
          </Link>
        </div>
      </section>
    </div>
  );
}
