import { Youtube, PlayCircle, Rocket, ArrowUpRight } from "lucide-react";

const CHANNEL_URL = "https://youtube.com/@practicalaiguide";

const startHere = [
  {
    title: "Welcome to Practical AI Guide",
    duration: "3:12",
    id: "welcome",
  },
  {
    title: "The 4 AI tools every beginner should know",
    duration: "8:47",
    id: "four-tools",
  },
  {
    title: "How to prompt like a pro (no jargon)",
    duration: "6:20",
    id: "prompt-basics",
  },
];

const latestVideos = [
  { title: "Research any topic in 30 minutes with AI", duration: "9:14", id: "research" },
  { title: "Turn any PDF into a study guide (NotebookLM tutorial)", duration: "7:32", id: "notebook-study" },
  { title: "Write your resume with Claude — full walkthrough", duration: "11:08", id: "resume" },
  { title: "Plan a family trip using AI (real example)", duration: "12:41", id: "vacation" },
];

const latestShorts = [
  { title: "1 prompt to fix your emails", id: "s1" },
  { title: "The Perplexity trick nobody uses", id: "s2" },
  { title: "ChatGPT voice mode > Google", id: "s3" },
  { title: "Claude vs ChatGPT in 30 sec", id: "s4" },
  { title: "Free AI = better than paid?", id: "s5" },
  { title: "Prompt fails that broke us", id: "s6" },
];

export default function Learn() {
  return (
    <div
      className="max-w-7xl mx-auto px-6 lg:px-10 py-16"
      data-testid="learn-page"
    >
      {/* HEADER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-end mb-16">
        <div className="lg:col-span-2">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-4">
            Practical AI Guide on YouTube
          </div>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white"
            data-testid="learn-title"
          >
            Watch. Then{" "}
            <span className="text-[#66E6D4]">actually use it.</span>
          </h1>
          <p className="mt-5 text-lg text-zinc-400 leading-relaxed max-w-2xl">
            Short, honest video tutorials on the AI tools we actually use.
            No hype, no affiliate spam — just the parts that matter.
          </p>
        </div>
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noreferrer"
          data-testid="learn-subscribe-cta"
          className="pag-btn-primary px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2 self-start lg:self-end"
        >
          <Youtube size={16} />
          Subscribe on YouTube
        </a>
      </div>

      {/* START HERE */}
      <Section title="Start here" subtitle="If you're new, watch these first.">
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          data-testid="learn-start-here"
        >
          {startHere.map((v, i) => (
            <VideoCard key={v.id} video={v} testid={`start-here-${v.id}`} index={i} />
          ))}
        </div>
      </Section>

      {/* LATEST VIDEOS */}
      <Section
        title="Latest videos"
        subtitle="Fresh long-form tutorials, weekly."
      >
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          data-testid="learn-latest-videos"
        >
          {latestVideos.map((v, i) => (
            <VideoCard
              key={v.id}
              video={v}
              wide
              testid={`latest-video-${v.id}`}
              index={i}
            />
          ))}
        </div>
      </Section>

      {/* LATEST SHORTS */}
      <Section title="Latest shorts" subtitle="60-second AI wins.">
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          data-testid="learn-latest-shorts"
        >
          {latestShorts.map((s, i) => (
            <ShortCard key={s.id} short={s} index={i} />
          ))}
        </div>
      </Section>

      {/* CTA STRIP */}
      <div
        className="mt-20 pag-card p-10 flex items-center justify-between gap-6 flex-wrap"
        data-testid="learn-cta-strip"
      >
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center">
            <Rocket size={22} className="text-[#66E6D4]" />
          </div>
          <div>
            <div className="text-xl font-semibold text-white tracking-tight">
              Join the Practical AI Guide channel
            </div>
            <div className="text-sm text-zinc-400 mt-1">
              New tutorials every week. Real workflows, real results.
            </div>
          </div>
        </div>
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noreferrer"
          data-testid="learn-cta-strip-link"
          className="pag-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2"
        >
          Open YouTube <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}

function Section({ title, subtitle, children }) {
  return (
    <section className="mb-20">
      <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-zinc-500 mt-1">{subtitle}</p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}

function VideoCard({ video, wide = false, testid, index }) {
  return (
    <a
      href={CHANNEL_URL}
      target="_blank"
      rel="noreferrer"
      className="pag-card group overflow-hidden pag-fade-up"
      data-testid={testid}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div
        className={`relative ${wide ? "aspect-[16/9]" : "aspect-video"} bg-gradient-to-br from-[#171717] to-[#0d0d0d] flex items-center justify-center overflow-hidden`}
      >
        <div className="absolute inset-0 pag-grid-bg opacity-40" aria-hidden />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-14 w-14 rounded-full bg-[#66E6D4] text-[#071a17] flex items-center justify-center shadow-[0_0_40px_-8px_rgba(102,230,212,0.55)] group-hover:scale-110 transition-transform">
            <PlayCircle size={26} strokeWidth={1.8} />
          </div>
        </div>
        <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/70 border border-white/10 text-[11px] mono text-zinc-200">
          {video.duration}
        </div>
      </div>
      <div className="p-5">
        <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-2">
          Practical AI Guide
        </div>
        <div className="text-base font-medium text-white leading-snug">
          {video.title}
        </div>
      </div>
    </a>
  );
}

function ShortCard({ short, index }) {
  return (
    <a
      href={CHANNEL_URL}
      target="_blank"
      rel="noreferrer"
      className="pag-card group overflow-hidden pag-fade-up"
      data-testid={`short-${short.id}`}
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="relative aspect-[9/16] bg-gradient-to-br from-[#1a1a1a] via-[#111] to-[#0a0a0a] flex items-end justify-start overflow-hidden">
        <div className="absolute inset-0 pag-grid-bg opacity-30" aria-hidden />
        <div className="absolute top-3 left-3 h-8 w-8 rounded-full bg-[#66E6D4]/15 border border-[#66E6D4]/30 flex items-center justify-center">
          <PlayCircle size={14} className="text-[#66E6D4]" />
        </div>
        <div className="relative p-4 text-sm text-white leading-snug font-medium">
          {short.title}
        </div>
      </div>
    </a>
  );
}
