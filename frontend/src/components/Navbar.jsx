import { NavLink, Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Menu, X, Sparkles, ChevronDown } from "lucide-react";

const primary = [
  { to: "/", label: "Home", testid: "nav-home", end: true },
  { to: "/workflows", label: "AI Workflows", testid: "nav-workflows" },
  { to: "/solution-finder", label: "Solution Finder", testid: "nav-solution-finder" },
  { to: "/prompt-lab", label: "Prompt Lab", testid: "nav-prompt-lab" },
  { to: "/learn", label: "Learn", testid: "nav-learn" },
];

const more = [
  { to: "/learning-hub", label: "Learning Hub", testid: "nav-learning-hub", description: "Curated paths for beginners" },
  { to: "/resources", label: "Resources", testid: "nav-resources", description: "The AI toolkit, curated" },
  { to: "/about", label: "About", testid: "nav-about", description: "The story and the mission" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { pathname } = useLocation();
  const moreRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const moreActive = more.some((m) => pathname === m.to);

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

        <nav className="hidden lg:flex items-center gap-0.5">
          {primary.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              data-testid={l.testid}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#66E6D4] bg-[#66E6D4]/10"
                    : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreOpen((v) => !v)}
              data-testid="nav-more-toggle"
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors inline-flex items-center gap-1 ${
                moreActive || moreOpen
                  ? "text-[#66E6D4] bg-[#66E6D4]/10"
                  : "text-zinc-300 hover:text-white hover:bg-white/[0.04]"
              }`}
              aria-expanded={moreOpen}
            >
              More
              <ChevronDown
                size={13}
                className={`transition-transform ${moreOpen ? "rotate-180" : ""}`}
              />
            </button>
            {moreOpen && (
              <div
                className="absolute right-0 top-full mt-2 w-72 pag-card p-2 shadow-2xl z-50"
                data-testid="nav-more-dropdown"
              >
                {more.map((m) => (
                  <Link
                    key={m.to}
                    to={m.to}
                    data-testid={m.testid}
                    onClick={() => setMoreOpen(false)}
                    className="block px-4 py-3 rounded-lg hover:bg-white/[0.04] transition-colors group"
                  >
                    <div className="text-sm font-medium text-white group-hover:text-[#66E6D4]">
                      {m.label}
                    </div>
                    <div className="text-xs text-zinc-500 mt-0.5">
                      {m.description}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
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
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          data-testid="nav-mobile-toggle"
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          className="lg:hidden border-t border-white/[0.06] bg-[#0b0b0b]/95 backdrop-blur-xl"
          data-testid="nav-mobile-menu"
        >
          <div className="px-6 py-4 flex flex-col gap-1">
            {primary.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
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
            <div className="mt-2 pt-2 border-t border-white/[0.06]">
              <div className="px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-semibold">
                More
              </div>
              {more.map((m) => (
                <NavLink
                  key={m.to}
                  to={m.to}
                  data-testid={`${m.testid}-mobile`}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg text-sm font-medium ${
                      isActive
                        ? "text-[#66E6D4] bg-[#66E6D4]/10"
                        : "text-zinc-300 hover:bg-white/[0.04]"
                    }`
                  }
                >
                  {m.label}
                </NavLink>
              ))}
            </div>
            <Link
              to="/prompt-lab"
              data-testid="nav-cta-prompt-lab-mobile"
              className="pag-btn-primary mt-4 px-5 py-3 text-sm inline-flex items-center justify-center gap-2"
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
