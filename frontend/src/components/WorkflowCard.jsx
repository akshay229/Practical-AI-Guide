import { Link } from "react-router-dom";
import {
  Compass,
  BookOpen,
  PenLine,
  Clapperboard,
  FileUser,
  Plane,
  ArrowUpRight,
  Clock,
  Gauge,
} from "lucide-react";

const iconMap = {
  compass: Compass,
  "book-open": BookOpen,
  "pen-line": PenLine,
  clapperboard: Clapperboard,
  "file-user": FileUser,
  plane: Plane,
};

export default function WorkflowCard({ workflow, index = 0 }) {
  const Icon = iconMap[workflow.icon] || Compass;

  return (
    <Link
      to={`/workflows/${workflow.slug}`}
      data-testid={`workflow-card-${workflow.slug}`}
      className="pag-card group relative overflow-hidden p-7 flex flex-col pag-fade-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start justify-between mb-6">
        <div className="h-12 w-12 rounded-xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center group-hover:bg-[#66E6D4]/15 transition-colors">
          <Icon size={20} className="text-[#66E6D4]" />
        </div>
        <span className="h-9 w-9 rounded-full border border-white/10 flex items-center justify-center text-zinc-500 group-hover:text-[#66E6D4] group-hover:border-[#66E6D4]/50 transition-colors">
          <ArrowUpRight size={16} />
        </span>
      </div>

      <h3 className="text-xl font-semibold text-white tracking-tight mb-2">
        {workflow.title}
      </h3>
      <p className="text-sm text-zinc-400 leading-relaxed mb-6 flex-1">
        {workflow.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {workflow.tools.map((t) => (
          <span
            key={t}
            className="pag-chip"
            data-testid={`workflow-tool-${workflow.slug}-${t.toLowerCase()}`}
          >
            {t}
          </span>
        ))}
      </div>

      <div className="pt-5 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-500">
        <span className="inline-flex items-center gap-1.5">
          <Gauge size={13} className="text-[#66E6D4]" />
          {workflow.difficulty}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock size={13} className="text-[#66E6D4]" />
          {workflow.estimatedTime}
        </span>
      </div>
    </Link>
  );
}
