import youtube from "@/data/youtube.json";
import { Youtube, PlayCircle, Rocket, ArrowUpRight } from "lucide-react";

const CHANNEL_URL = youtube.channel.url;
const SUBSCRIBE_URL = youtube.channel.subscribeUrl;

export default function Learn() {
  const featured =
    [...youtube.startHere, ...youtube.latest].find((v) => v.videoId) ||
    youtube.startHere[0];

  return (
    <div
      className="max-w-7xl mx-auto px-6 lg:px-10 py-16"
      data-testid="learn-page"
    >
      {/* HEADER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-end mb-16">
        <div className="lg:col-span-2">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-4">
            Practical AI Guide · {youtube.channel.handle}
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
          href={SUBSCRIBE_URL}
          target="_blank"
          rel="noreferrer"
          data-testid="learn-subscribe-cta"
          className="pag-btn-primary px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2 self-start lg:self-end"
        >
          <Youtube size={16} />
          Subscribe on YouTube
        </a>
      </div>

      {/* FEATURED EMBED */}
      {featured?.videoId ? (
        <FeaturedEmbed video={featured} />
      ) : (
        <FeaturedPlaceholder />
      )}

      {/* START HERE */}
      <Section
        title="Start here"
        subtitle="If you're new, watch these first."
      >
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          data-testid="learn-start-here"
        >
          {youtube.startHere.map((v, i) => (
            <VideoCard
              key={v.id}
              video={v}
              testid={`start-here-${v.id}`}
              index={i}
            />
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
          {youtube.latest.map((v, i) => (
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
          {youtube.shorts.map((s, i) => (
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

function FeaturedEmbed({ video }) {
  return (
    <div
      className="mb-20 pag-card overflow-hidden"
      data-testid="learn-featured-embed"
    >
      <div className="aspect-video bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${video.videoId}?rel=0&modestbranding=1`}
          title={video.title}
          className="w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className="p-6">
        <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-2">
          Featured
        </div>
        <div className="text-xl font-semibold text-white tracking-tight">
          {video.title}
        </div>
      </div>
    </div>
  );
}

function FeaturedPlaceholder() {
  return (
    <div
      className="mb-20 pag-card p-10 flex items-center justify-between gap-6 flex-wrap"
      data-testid="learn-featured-placeholder"
    >
      <div className="flex items-center gap-5">
        <div className="h-16 w-16 rounded-2xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center">
          <Youtube size={26} className="text-[#66E6D4]" />
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-2">
            Featured video
          </div>
          <div className="text-xl font-semibold text-white tracking-tight">
            The Practical AI Guide feed is live on{" "}
            {youtube.channel.handle}
          </div>
          <div className="text-sm text-zinc-400 mt-1 max-w-xl">
            Video embeds will appear here as soon as we drop the first ones.
            In the meantime, head straight to the channel.
          </div>
        </div>
      </div>
      <a
        href={CHANNEL_URL}
        target="_blank"
        rel="noreferrer"
        data-testid="learn-featured-open"
        className="pag-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2"
      >
        <Youtube size={16} /> Open on YouTube
      </a>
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
  const href = video.videoId
    ? `https://www.youtube.com/watch?v=${video.videoId}`
    : CHANNEL_URL;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="pag-card group overflow-hidden pag-fade-up"
      data-testid={testid}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div
        className={`relative ${wide ? "aspect-[16/9]" : "aspect-video"} bg-gradient-to-br from-[#171717] to-[#0d0d0d] flex items-center justify-center overflow-hidden`}
      >
        {video.videoId ? (
          <img
            src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
            alt={video.title}
            className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 pag-grid-bg opacity-40" aria-hidden />
        )}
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
  const href = short.videoId
    ? `https://www.youtube.com/shorts/${short.videoId}`
    : CHANNEL_URL;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="pag-card group overflow-hidden pag-fade-up"
      data-testid={`short-${short.id}`}
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="relative aspect-[9/16] bg-gradient-to-br from-[#1a1a1a] via-[#111] to-[#0a0a0a] flex items-end justify-start overflow-hidden">
        {short.videoId ? (
          <img
            src={`https://i.ytimg.com/vi/${short.videoId}/hqdefault.jpg`}
            alt={short.title}
            className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 pag-grid-bg opacity-30" aria-hidden />
        )}
        <div className="absolute top-3 left-3 h-8 w-8 rounded-full bg-[#66E6D4]/15 border border-[#66E6D4]/30 flex items-center justify-center backdrop-blur">
          <PlayCircle size={14} className="text-[#66E6D4]" />
        </div>
        <div className="relative p-4 text-sm text-white leading-snug font-medium bg-gradient-to-t from-black/80 via-black/40 to-transparent w-full">
          {short.title}
        </div>
      </div>
    </a>
  );
}
