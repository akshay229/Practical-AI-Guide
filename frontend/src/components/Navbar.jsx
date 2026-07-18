import { NavLink, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";

const links = [
  { to: "/", label: "Home", testid: "nav-home" },
  { to: "/workflows", label: "AI Workflows", testid: "nav-workflows" },
  { to: "/prompt-lab", label: "Prompt Lab", testid: "nav-prompt-lab" },
  { to: "/learn", label: "Learn", testid: "nav-learn" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[#0b0b0b]/75 backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link
          to="/"
          data-testid="nav-logo"
          className="flex items-center gap-2.5 group"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#66E6D4]/10 border border-[#66E6D4]/30">
            <span className="absolute h-2 w-2 rounded-full bg-[#66E6D4] pag-pulse-dot" />
            <Sparkles size={14} className="text-[#66E6D4] relative" />
          </span>
          <div className="leading-tight">
            <div className="text-[15px] font-semibold tracking-tight text-white">
              Practical AI Guide
            </div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              Learn · Prompt · Build
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              data-testid={l.testid}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#66E6D4] bg-[#66E6D4]/10"
                    : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/prompt-lab"
            data-testid="nav-cta-prompt-lab"
            className="pag-btn-primary px-5 py-2.5 text-sm inline-flex items-center gap-2"
          >
            <Sparkles size={14} />
            Prompt Studio
          </Link>
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          data-testid="nav-mobile-toggle"
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          className="md:hidden border-t border-white/[0.06] bg-[#0b0b0b]/95 backdrop-blur-xl"
          data-testid="nav-mobile-menu"
        >
          <div className="px-6 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                data-testid={`${l.testid}-mobile`}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-sm font-medium ${
                    isActive
                      ? "text-[#66E6D4] bg-[#66E6D4]/10"
                      : "text-zinc-300 hover:bg-white/[0.04]"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/prompt-lab"
              data-testid="nav-cta-prompt-lab-mobile"
              className="pag-btn-primary mt-2 px-5 py-3 text-sm inline-flex items-center justify-center gap-2"
            >
              <Sparkles size={14} />
              Open Prompt Studio
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
