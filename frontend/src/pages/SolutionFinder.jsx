import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import solutions from "@/data/solutions.json";
import tools from "@/data/tools.json";
import {
  Sparkles,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  RefreshCcw,
  Wand2,
} from "lucide-react";

export default function SolutionFinder() {
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");
  const [budget, setBudget] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = goal && level && budget;

  const result = useMemo(() => {
    if (!goal) return null;
    const solution = solutions.solutions[goal];
    if (!solution) return null;
    const primary = solution.primary
      .map((name) => tools.tools.find((t) => t.name === name))
      .filter(Boolean);
    const supporting = (solution.supporting || [])
      .map((name) => tools.tools.find((t) => t.name === name))
      .filter(Boolean);
    return { ...solution, primary, supporting };
  }, [goal]);

  const reset = () => {
    setGoal("");
    setLevel("");
    setBudget("");
    setSubmitted(false);
  };

  return (
    <div
      className="max-w-6xl mx-auto px-6 lg:px-10 py-16"
      data-testid="solution-finder-page"
    >
      <div className="max-w-3xl">
        <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-4">
          AI Solution Finder
        </div>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white"
          data-testid="solution-finder-title"
        >
          Tell us your goal.{" "}
          <span className="text-[#66E6D4]">We’ll pick the tools.</span>
        </h1>
        <p className="mt-5 text-lg text-zinc-400 leading-relaxed">
          Three quick questions. In seconds, get a personalized recommendation
          for which AI tools to use and how to combine them.
        </p>
      </div>

      {!submitted ? (
        <div
          className="mt-12 pag-card p-8 md:p-10 space-y-10"
          data-testid="solution-finder-form"
        >
          <QuestionBlock
            step={1}
            label="What do you want to do?"
            options={solutions.goals}
            selected={goal}
            onSelect={setGoal}
            testid="goal"
          />
          <QuestionBlock
            step={2}
            label="How comfortable are you with AI?"
            options={solutions.levels}
            selected={level}
            onSelect={setLevel}
            testid="level"
          />
          <QuestionBlock
            step={3}
            label="What's your budget?"
            options={solutions.budgets}
            selected={budget}
            onSelect={setBudget}
            testid="budget"
          />

          <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between flex-wrap gap-4">
            <div className="text-xs text-zinc-500">
              No account. No email. Nothing saved.
            </div>
            <button
              disabled={!canSubmit}
              onClick={() => setSubmitted(true)}
              data-testid="solution-finder-submit"
              className="pag-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Sparkles size={15} />
              Show my AI stack
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-12 space-y-8" data-testid="solution-finder-result">
          <div className="pag-card p-8 md:p-10">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-3">
                  Your AI stack
                </div>
                <h2 className="text-3xl font-semibold text-white tracking-tight">
                  For{" "}
                  <span className="text-[#66E6D4]">
                    {solutions.goals.find((g) => g.id === goal)?.label.toLowerCase()}
                  </span>
                </h2>
                <p className="mt-3 text-sm text-zinc-400">
                  {solutions.levels.find((l) => l.id === level)?.label} ·{" "}
                  {solutions.budgets.find((b) => b.id === budget)?.label}
                </p>
              </div>
              <button
                onClick={reset}
                data-testid="solution-finder-reset"
                className="pag-btn-secondary px-4 py-2 text-xs inline-flex items-center gap-2"
              >
                <RefreshCcw size={13} /> Start over
              </button>
            </div>

            <div className="mt-8 flex items-start gap-3 p-5 rounded-xl bg-[#66E6D4]/[0.06] border border-[#66E6D4]/20">
              <Wand2 size={18} className="text-[#66E6D4] shrink-0 mt-0.5" />
              <p className="text-sm text-zinc-200 leading-relaxed">
                {result?.recommendation}
              </p>
            </div>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-400 font-semibold mb-4">
              Primary tools
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {result?.primary.map((t) => (
                <ToolCard key={t.name} tool={t} />
              ))}
            </div>
          </div>

          {result?.supporting.length > 0 && (
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-400 font-semibold mb-4">
                Supporting tools
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {result.supporting.map((t) => (
                  <ToolCard key={t.name} tool={t} muted />
                ))}
              </div>
            </div>
          )}

          {result?.workflow && (
            <Link
              to={`/workflows/${result.workflow}`}
              data-testid="solution-finder-workflow-link"
              className="pag-card group p-8 flex items-center justify-between gap-6 flex-wrap"
            >
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-2">
                  Ready-made workflow
                </div>
                <div className="text-xl font-semibold text-white tracking-tight">
                  Follow the step-by-step guide →
                </div>
                <div className="text-sm text-zinc-400 mt-1">
                  Skip the guesswork. Use the pre-built workflow for this goal.
                </div>
              </div>
              <span className="h-11 w-11 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-[#66E6D4] group-hover:border-[#66E6D4]/50 transition-colors">
                <ArrowRight size={16} />
              </span>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

function QuestionBlock({ step, label, options, selected, onSelect, testid }) {
  return (
    <div data-testid={`solution-question-${testid}`}>
      <div className="flex items-center gap-3 mb-5">
        <div className="h-7 w-7 rounded-full bg-[#66E6D4]/10 border border-[#66E6D4]/25 text-[#66E6D4] text-xs font-semibold mono flex items-center justify-center">
          {String(step).padStart(2, "0")}
        </div>
        <div className="text-base font-semibold text-white tracking-tight">
          {label}
        </div>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => {
          const active = selected === o.id;
          return (
            <button
              key={o.id}
              onClick={() => onSelect(o.id)}
              data-testid={`solution-option-${testid}-${o.id}`}
              className={`px-4 py-2.5 rounded-full text-sm font-medium border transition-colors inline-flex items-center gap-2 ${
                active
                  ? "bg-[#66E6D4] text-[#071a17] border-[#66E6D4]"
                  : "bg-white/[0.03] text-zinc-300 border-white/10 hover:border-[#66E6D4]/40 hover:text-white"
              }`}
            >
              {active && <CheckCircle2 size={14} />}
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ToolCard({ tool, muted = false }) {
  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noreferrer"
      className={`pag-card group p-6 flex flex-col ${muted ? "opacity-95" : ""}`}
      data-testid={`solution-tool-${tool.name.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-base font-semibold text-white">
            {tool.name}
          </div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mt-1">
            {tool.vendor} · {tool.pricing}
          </div>
        </div>
        <ExternalLink
          size={15}
          className="text-zinc-500 group-hover:text-[#66E6D4] transition-colors mt-1"
        />
      </div>
      <p className="text-sm text-zinc-400 leading-relaxed">{tool.why}</p>
    </a>
  );
}
