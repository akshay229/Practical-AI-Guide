import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-1.5 text-xs text-zinc-500"
      data-testid="breadcrumbs"
    >
      {items.map((it, i) => {
        const isLast = i === items.length - 1;
        const key = `${it.href || it.label}-${i}`;
        return (
          <span key={key} className="inline-flex items-center gap-1.5">
            {i === 0 && <Home size={12} className="text-zinc-500" />}
            {isLast || !it.href ? (
              <span
                className="text-zinc-300"
                data-testid={`breadcrumb-${i}`}
                aria-current={isLast ? "page" : undefined}
              >
                {it.label}
              </span>
            ) : (
              <Link
                to={it.href}
                data-testid={`breadcrumb-${i}`}
                className="text-zinc-400 hover:text-[#66E6D4] transition-colors"
              >
                {it.label}
              </Link>
            )}
            {!isLast && (
              <ChevronRight size={12} className="text-zinc-600 mx-0.5" />
            )}
          </span>
        );
      })}
    </nav>
  );
}
