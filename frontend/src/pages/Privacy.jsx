export default function Privacy() {
  return (
    <div
      className="max-w-3xl mx-auto px-6 lg:px-10 py-20"
      data-testid="privacy-page"
    >
      <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-4">
        Privacy
      </div>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-white">
        Privacy Policy
      </h1>
      <div className="mt-8 space-y-6 text-base text-zinc-300 leading-relaxed">
        <p>
          Practical AI Guide is a static site. We do not require accounts,
          logins, or personal information to use the workflows or the Prompt
          Studio.
        </p>

        <Section title="What we don't do">
          <ul className="list-disc pl-5 space-y-2 text-zinc-400">
            <li>We do not track you with cookies or fingerprinting.</li>
            <li>We do not sell or share any data — we don’t collect any.</li>
            <li>
              We do not run analytics scripts, ad pixels, or third-party
              trackers.
            </li>
            <li>
              The Prompt Studio runs entirely in your browser. Nothing you
              type is sent to a server.
            </li>
          </ul>
        </Section>

        <Section title="External links">
          <p className="text-zinc-400">
            When you visit our YouTube channel or click links to third-party
            AI tools, those services (YouTube, OpenAI, Anthropic, Google,
            Canva, Perplexity) have their own privacy policies. We recommend
            reviewing them.
          </p>
        </Section>

        <Section title="Contact">
          <p className="text-zinc-400">
            Questions about privacy? Reach out via the Practical AI Guide
            YouTube channel comments — we read them all.
          </p>
        </Section>

        <p className="text-sm text-zinc-500">
          Last updated: {new Date().toLocaleDateString()}.
        </p>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-white mb-3">{title}</h2>
      {children}
    </div>
  );
}
