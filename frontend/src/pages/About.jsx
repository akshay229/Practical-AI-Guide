import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-10 py-20" data-testid="about-page">
      <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-4">
        About
      </div>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-white">
        A beginner-friendly playbook for actually using AI.
      </h1>
      <div className="mt-8 space-y-5 text-base text-zinc-300 leading-relaxed">
        <p>
          Practical AI Guide exists because most AI content online falls into
          two camps: overhyped viral threads that promise magic, or dense
          research papers you can’t read on the train. Neither helps a
          curious human get better at their real work.
        </p>
        <p>
          This site is the middle path — practical workflows, tool-specific
          prompts, and short tutorials that show you how to use ChatGPT,
          Claude, Gemini, Perplexity, NotebookLM, and Canva together to get
          something done.
        </p>
        <p>
          No login. No paywall. No affiliate spam. If you find a workflow
          that saves you 20 minutes, tell a friend. That’s the only currency
          we care about.
        </p>
      </div>

      <div className="mt-12 pag-card p-8 flex items-center gap-5 flex-wrap">
        <div className="h-12 w-12 rounded-xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center">
          <Sparkles size={20} className="text-[#66E6D4]" />
        </div>
        <div className="flex-1 min-w-[220px]">
          <div className="text-lg font-semibold text-white">
            Start with a workflow
          </div>
          <div className="text-sm text-zinc-400">
            The fastest way to see the value.
          </div>
        </div>
        <Link
          to="/workflows"
          data-testid="about-workflows-cta"
          className="pag-btn-primary px-5 py-2.5 text-sm inline-flex items-center gap-2"
        >
          Explore <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
