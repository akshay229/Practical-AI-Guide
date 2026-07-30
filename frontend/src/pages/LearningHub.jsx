import { Link } from "react-router-dom";
import workflows from "@/data/workflows.json";
import {
  ArrowRight,
  ArrowUpRight,
  Youtube,
  Compass,
  Sparkles,
  BookOpen,
  Library,
} from "lucide-react";
import youtube from "@/data/youtube.json";

const paths = [
  {
    title: "Start with a workflow",
    body: "Pick a real task and follow a step-by-step, tool-specific playbook. The fastest way to see the value of AI.",
    icon: Compass,
    to: "/workflows",
    cta: "Browse workflows",
    testid: "path-workflows",
  },
  {
    title: "Not sure where to start?",
    body: "Take the 3-question Solution Finder. We'll pick the right tools for your goal, skill level, and budget.",
    icon: Sparkles,
    to: "/solution-finder",
    cta: "Find my AI stack",
    testid: "path-solution-finder",
  },
  {
    title: "Watch and learn",
    body: "Short, honest video tutorials on the Practical AI Guide YouTube channel. No hype, no filler.",
    icon: Youtube,
    to: "/learn",
    cta: "Open the Learn hub",
    testid: "path-learn",
  },
  {
    title: "Browse the toolkit",
    body: "A curated list of every AI tool worth knowing — with a one-line reason why. Free and paid.",
    icon: Library,
    to: "/resources",
    cta: "See the resources",
    testid: "path-resources",
  },
];

export default function LearningHub() {
  return (
    <div data-testid="learning-hub-page">
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 pag-grid-bg opacity-70" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-4">
            Learning Hub
          </div>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white max-w-4xl"
            data-testid="learning-hub-title"
          >
            One place to learn AI —{" "}
            <span className="text-[#66E6D4]">at your own pace.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-zinc-400 leading-relaxed">
            Curated learning paths for beginners. Pick the way you like to
            learn — by doing, watching, or exploring — and Practical AI Guide
            will meet you there.
          </p>
        </div>
      </section>

      {/* Learning paths */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-400 font-semibold mb-6">
          Choose your path
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {paths.map((p, i) => {
            const Icon = p.icon;
            return (
              <Link
                key={p.title}
                to={p.to}
                data-testid={p.testid}
                className="pag-card group p-8 pag-fade-up flex flex-col"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="h-12 w-12 rounded-xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center">
                    <Icon size={20} className="text-[#66E6D4]" />
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-zinc-500 group-hover:text-[#66E6D4] transition-colors"
                  />
                </div>
                <div className="text-xl font-semibold text-white mb-2 tracking-tight">
                  {p.title}
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed flex-1 mb-6">
                  {p.body}
                </p>
                <div className="inline-flex items-center gap-1.5 text-sm text-[#66E6D4] font-medium">
                  {p.cta}
                  <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Beginner track */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-3">
              Beginner track
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight max-w-xl">
              Start with these three workflows.
            </h2>
          </div>
          <Link
            to="/workflows"
            data-testid="learning-hub-all-workflows"
            className="text-sm text-zinc-300 hover:text-[#66E6D4] transition-colors inline-flex items-center gap-1.5"
          >
            See all workflows
            <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {workflows
            .filter((w) => w.difficulty === "Beginner")
            .slice(0, 3)
            .map((w, i) => (
              <Link
                key={w.slug}
                to={`/workflows/${w.slug}`}
                data-testid={`learning-hub-workflow-${w.slug}`}
                className="pag-card group p-7 pag-fade-up flex flex-col"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-3">
                  Step {i + 1} · {w.estimatedTime}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 tracking-tight">
                  {w.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed flex-1 mb-4">
                  {w.description}
                </p>
                <div className="inline-flex items-center gap-1.5 text-sm text-[#66E6D4] font-medium">
                  Begin
                  <ArrowRight size={14} />
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* YouTube strip */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div
          className="pag-card p-8 md:p-10 flex items-center justify-between gap-6 flex-wrap"
          data-testid="learning-hub-youtube-cta"
        >
          <div className="flex items-center gap-5 flex-wrap">
            <div className="h-14 w-14 rounded-2xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center">
              <BookOpen size={22} className="text-[#66E6D4]" />
            </div>
            <div>
              <div className="text-xl font-semibold text-white tracking-tight">
                Prefer to watch? Subscribe on YouTube.
              </div>
              <div className="text-sm text-zinc-400 mt-1">
                New Practical AI Guide tutorials every week — real workflows,
                real results.
              </div>
            </div>
          </div>
          <a
            href={youtube.channel.subscribeUrl}
            target="_blank"
            rel="noreferrer"
            data-testid="learning-hub-subscribe"
            className="pag-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2"
          >
            <Youtube size={16} />
            Subscribe
          </a>
        </div>
      </section>
    </div>
  );
}
