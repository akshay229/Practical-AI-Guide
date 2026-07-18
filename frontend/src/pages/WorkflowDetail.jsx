import { useParams, Link, useNavigate } from "react-router-dom";
import workflows from "@/data/workflows.json";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Gauge,
  Wrench,
  Lightbulb,
  Youtube,
  Target,
  CheckCircle2,
} from "lucide-react";

export default function WorkflowDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const workflow = workflows.find((w) => w.slug === slug);

  if (!workflow) {
    return (
      <div
        className="max-w-3xl mx-auto px-6 py-20 text-center"
        data-testid="workflow-not-found"
      >
        <h1 className="text-3xl font-semibold text-white">
          Workflow not found
        </h1>
        <p className="mt-3 text-zinc-400">
          The workflow you were looking for doesn’t exist.
        </p>
        <button
          onClick={() => navigate("/workflows")}
          data-testid="workflow-not-found-back"
          className="pag-btn-primary mt-8 px-6 py-3 text-sm inline-flex items-center gap-2"
        >
          <ArrowLeft size={14} /> Back to workflows
        </button>
      </div>
    );
  }

  const idx = workflows.findIndex((w) => w.slug === slug);
  const next = workflows[(idx + 1) % workflows.length];

  return (
    <div data-testid="workflow-detail-page">
      {/* HEADER */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 pag-grid-bg opacity-70" aria-hidden />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-10 py-16">
          <Link
            to="/workflows"
            data-testid="workflow-back-link"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-[#66E6D4] transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            All workflows
          </Link>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="pag-chip" data-testid="workflow-difficulty">
              <Gauge size={12} className="text-[#66E6D4]" />
              {workflow.difficulty}
            </span>
            <span className="pag-chip" data-testid="workflow-time">
              <Clock size={12} className="text-[#66E6D4]" />
              {workflow.estimatedTime}
            </span>
            {workflow.tools.map((t) => (
              <span key={t} className="pag-chip">
                {t}
              </span>
            ))}
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white max-w-3xl"
            data-testid="workflow-detail-title"
          >
            {workflow.title}
          </h1>
          <p className="mt-5 text-lg text-zinc-400 max-w-2xl leading-relaxed">
            {workflow.description}
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* MAIN */}
        <div className="lg:col-span-2 space-y-14">
          {/* GOAL */}
          <div data-testid="workflow-goal">
            <SectionHeader icon={Target} label="The goal" />
            <p className="text-base text-zinc-300 leading-relaxed">
              {workflow.goal}
            </p>
          </div>

          {/* STEPS */}
          <div data-testid="workflow-steps">
            <SectionHeader icon={CheckCircle2} label="Step by step" />
            <ol className="space-y-4">
              {workflow.steps.map((s, i) => (
                <li
                  key={i}
                  className="pag-card p-6 flex gap-5"
                  data-testid={`workflow-step-${i + 1}`}
                >
                  <div className="shrink-0 h-10 w-10 rounded-full bg-[#66E6D4]/10 border border-[#66E6D4]/30 flex items-center justify-center text-[#66E6D4] text-sm font-semibold mono">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-base font-semibold text-white">
                        {s.title}
                      </h3>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 font-semibold">
                        {s.tool}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {s.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* TOOLS */}
          <div data-testid="workflow-tools-section">
            <SectionHeader icon={Wrench} label="Tools you'll use" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {workflow.toolExplanations.map((t) => (
                <div
                  key={t.name}
                  className="pag-card p-5"
                  data-testid={`workflow-tool-explanation-${t.name.toLowerCase()}`}
                >
                  <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-2">
                    {t.name}
                  </div>
                  <div className="text-sm text-zinc-300 leading-relaxed">
                    {t.role}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TIPS */}
          <div data-testid="workflow-tips">
            <SectionHeader icon={Lightbulb} label="Pro tips" />
            <ul className="space-y-3">
              {workflow.tips.map((tip, i) => (
                <li
                  key={i}
                  className="flex gap-3 items-start text-sm text-zinc-300 leading-relaxed"
                  data-testid={`workflow-tip-${i + 1}`}
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#66E6D4]" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* SIDEBAR */}
        <aside className="space-y-6">
          <div className="pag-card p-6" data-testid="workflow-meta-card">
            <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-4">
              At a glance
            </div>
            <MetaRow label="Difficulty" value={workflow.difficulty} />
            <MetaRow label="Time" value={workflow.estimatedTime} />
            <MetaRow label="Tools" value={`${workflow.tools.length} used`} />
          </div>

          <div
            className="pag-card p-6"
            data-testid="workflow-related-tutorials"
          >
            <div className="flex items-center gap-2 mb-3">
              <Youtube size={16} className="text-[#66E6D4]" />
              <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold">
                Related tutorials
              </div>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Video tutorials for this workflow will land here soon on the
              Practical AI Guide YouTube channel.
            </p>
            <Link
              to="/learn"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-[#66E6D4] font-medium"
              data-testid="workflow-related-learn-link"
            >
              Visit the Learn hub
              <ArrowRight size={13} />
            </Link>
          </div>
        </aside>
      </div>

      {/* NEXT WORKFLOW */}
      <section className="max-w-5xl mx-auto px-6 lg:px-10 pb-24">
        <Link
          to={`/workflows/${next.slug}`}
          className="pag-card group p-8 flex items-center justify-between gap-6 flex-wrap"
          data-testid="workflow-next-link"
        >
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-2">
              Next workflow
            </div>
            <div className="text-xl font-semibold text-white tracking-tight">
              {next.title}
            </div>
          </div>
          <span className="h-11 w-11 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-[#66E6D4] group-hover:border-[#66E6D4]/50 transition-colors">
            <ArrowRight size={16} />
          </span>
        </Link>
      </section>
    </div>
  );
}

function SectionHeader({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <div className="h-8 w-8 rounded-lg bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center">
        <Icon size={14} className="text-[#66E6D4]" />
      </div>
      <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-400 font-semibold">
        {label}
      </div>
    </div>
  );
}

function MetaRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-white/[0.05] last:border-b-0">
      <span className="text-xs text-zinc-500 uppercase tracking-wider">
        {label}
      </span>
      <span className="text-sm text-white font-medium">{value}</span>
    </div>
  );
}
