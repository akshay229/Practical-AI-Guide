import { Link } from "react-router-dom";
import { Youtube, Sparkles } from "lucide-react";
import youtube from "@/data/youtube.json";

export default function Footer() {
  return (
    <footer
      className="mt-24 border-t border-white/[0.06] bg-[#0a0a0a]"
      data-testid="site-footer"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2 max-w-md">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#66E6D4]/10 border border-[#66E6D4]/30">
              <Sparkles size={14} className="text-[#66E6D4]" />
            </span>
            <span className="text-[15px] font-semibold text-white tracking-tight">
              Practical AI Guide
            </span>
          </div>
          <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
            The beginner-friendly playbook for using AI in real life —
            practical workflows, better prompts, and honest tutorials. No
            hype, no gimmicks.
          </p>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-4">
            Explore
          </div>
          <ul className="space-y-2.5">
            <li>
              <Link
                to="/workflows"
                data-testid="footer-link-workflows"
                className="text-sm text-zinc-300 hover:text-[#66E6D4] transition-colors"
              >
                AI Workflows
              </Link>
            </li>
            <li>
              <Link
                to="/solution-finder"
                data-testid="footer-link-solution-finder"
                className="text-sm text-zinc-300 hover:text-[#66E6D4] transition-colors"
              >
                Solution Finder
              </Link>
            </li>
            <li>
              <Link
                to="/prompt-lab"
                data-testid="footer-link-prompt-lab"
                className="text-sm text-zinc-300 hover:text-[#66E6D4] transition-colors"
              >
                Prompt Lab
              </Link>
            </li>
            <li>
              <Link
                to="/learn"
                data-testid="footer-link-learn"
                className="text-sm text-zinc-300 hover:text-[#66E6D4] transition-colors"
              >
                Learn
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-4">
            More
          </div>
          <ul className="space-y-2.5">
            <li>
              <Link
                to="/learning-hub"
                data-testid="footer-link-learning-hub"
                className="text-sm text-zinc-300 hover:text-[#66E6D4] transition-colors"
              >
                Learning Hub
              </Link>
            </li>
            <li>
              <Link
                to="/resources"
                data-testid="footer-link-resources"
                className="text-sm text-zinc-300 hover:text-[#66E6D4] transition-colors"
              >
                Resources
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                data-testid="footer-link-about"
                className="text-sm text-zinc-300 hover:text-[#66E6D4] transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <a
                href={youtube.channel.url}
                target="_blank"
                rel="noreferrer"
                data-testid="footer-link-youtube"
                className="text-sm text-zinc-300 hover:text-[#66E6D4] transition-colors inline-flex items-center gap-1.5"
              >
                <Youtube size={14} />
                YouTube
              </a>
            </li>
            <li>
              <Link
                to="/privacy"
                data-testid="footer-link-privacy"
                className="text-sm text-zinc-300 hover:text-[#66E6D4] transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <div data-testid="footer-copyright">
            © {new Date().getFullYear()} Practical AI Guide. Built for
            curious humans.
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#66E6D4] pag-pulse-dot" />
            <span>Live · v1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
