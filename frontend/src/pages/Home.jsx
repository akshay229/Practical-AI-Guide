import { Link } from "react-router-dom";
import {
  Sparkles,
  Zap,
  Youtube,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import workflows from "@/data/workflows.json";

const features = [
  {
    icon: Zap,
    title: "AI Workflows",
    label: "Step by step",
    body: "Follow proven, tool-specific AI workflows for common real-life tasks — research, study, writing, resumes, and travel.",
    to: "/workflows",
    cta: "Browse workflows",
    testid: "feature-workflows",
  },
  {
    icon: Sparkles,
    title: "AI Prompt Studio",
    label: "Better prompts",
    body: "Generate professional prompts for ChatGPT, Claude, Gemini and NotebookLM — tuned by task, tone, and tool.",
    to: "/prompt-lab",
    cta: "Open the studio",
    testid: "feature-prompt-studio",
  },
  {
    icon: Youtube,
    title: "Learn",
    label: "On YouTube",
    body: "Watch Practical AI Guide tutorials — short, honest, no-hype videos that show you how it actually works.",
    to: "/learn",
    cta: "Watch tutorials",
    testid: "feature-learn",
  },
];

const trust = [
  "No hype, no bots, no affiliate spam",
  "100% free — nothing to sign up for",
  "Real workflows tested by real humans",
];

export default function Home() {
  return (
    <div data-testid="home-page">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pag-grid-bg" aria-hidden />
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, rgba(102,230,212,0.15) 0%, rgba(102,230,212,0) 60%)",
          }}
          aria-hidden
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-28">
          <div
            className="pag-fade-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md"
            data-testid="hero-badge"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#66E6D4] pag-pulse-dot" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-300 font-semibold">
              For beginners · Practical · Free
            </span>
          </div>

          <h1
            className="pag-fade-up mt-8 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] max-w-4xl"
            style={{ animationDelay: "120ms" }}
            data-testid="hero-title"
          >
            Learn AI the{" "}
            <span className="relative inline-block">
              <span className="text-[#66E6D4]">Practical</span>
              <span
                className="absolute left-0 -bottom-2 h-[3px] w-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(102,230,212,1) 0%, rgba(102,230,212,0) 100%)",
                }}
                aria-hidden
              />
            </span>{" "}
            Way.
          </h1>

          <p
            className="pag-fade-up mt-6 max-w-2xl text-lg text-zinc-400 leading-relaxed"
            style={{ animationDelay: "220ms" }}
            data-testid="hero-subtitle"
          >
            Discover practical AI workflows, generate better prompts, and
            learn how to use AI tools effectively — without the hype, the
            jargon, or the chatbot detours.
          </p>

          <div
            className="pag-fade-up mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{ animationDelay: "320ms" }}
          >
            <Link
              to="/workflows"
              data-testid="hero-cta-workflows"
              className="pag-btn-primary px-6 py-3.5 inline-flex items-center gap-2 text-sm"
            >
              Explore AI Workflows
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/prompt-lab"
              data-testid="hero-cta-prompt-studio"
              className="pag-btn-secondary px-6 py-3.5 inline-flex items-center gap-2 text-sm"
            >
              <Sparkles size={15} className="text-[#66E6D4]" />
              Open AI Prompt Studio
            </Link>
          </div>

          <ul
            className="pag-fade-up mt-12 flex flex-wrap gap-x-8 gap-y-3"
            style={{ animationDelay: "440ms" }}
            data-testid="hero-trust-list"
          >
            {trust.map((t) => (
              <li
                key={t}
                className="inline-flex items-center gap-2 text-sm text-zinc-400"
              >
                <CheckCircle2 size={14} className="text-[#66E6D4]" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.title}
                to={f.to}
                data-testid={f.testid}
                className="pag-card group p-8 pag-fade-up flex flex-col"
                style={{ animationDelay: `${500 + i * 90}ms` }}
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="h-12 w-12 rounded-xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center">
                    <Icon size={20} className="text-[#66E6D4]" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-semibold">
                    {f.label}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-white mb-3">
                  {f.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed flex-1 mb-8">
                  {f.body}
                </p>
                <div className="inline-flex items-center gap-1.5 text-sm text-[#66E6D4] font-medium">
                  {f.cta}
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* WORKFLOW PREVIEW STRIP */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-10 pb-32">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-3">
              Popular workflows
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight max-w-xl">
              Real tasks, real tools, real outcomes.
            </h2>
          </div>
          <Link
            to="/workflows"
            data-testid="home-see-all-workflows"
            className="text-sm text-zinc-300 hover:text-[#66E6D4] transition-colors inline-flex items-center gap-1.5"
          >
            See all 6 workflows
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workflows.slice(0, 3).map((w, i) => (
            <Link
              key={w.slug}
              to={`/workflows/${w.slug}`}
              data-testid={`home-workflow-preview-${w.slug}`}
              className="pag-card group p-7 pag-fade-up flex flex-col"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-3">
                {w.difficulty} · {w.estimatedTime}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 tracking-tight">
                {w.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed flex-1 mb-5">
                {w.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {w.tools.map((t) => (
                  <span key={t} className="pag-chip">
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
