// Local, rule-based prompt improver.
// No LLM, no API. Applies a deterministic sequence of "sharpeners" to
// upgrade an existing prompt each time the user clicks "Improve".

const SHARPENERS = [
  {
    name: "Chain-of-thought",
    marker: "# Reasoning",
    apply: (p) =>
      p +
      `\n\n# Reasoning\nThink step-by-step before writing your final answer. Show your reasoning briefly, then present the final deliverable clearly separated by a "---" divider.`,
  },
  {
    name: "Clarifying questions",
    marker: "# Clarify First",
    apply: (p) =>
      p +
      `\n\n# Clarify First\nIf any part of the request is ambiguous, ask me up to 3 focused clarifying questions before producing the deliverable. If everything is clear, proceed directly.`,
  },
  {
    name: "Examples & non-examples",
    marker: "# Examples",
    apply: (p) =>
      p +
      `\n\n# Examples\nBefore your final answer, provide 1 short example of what a great response would look like, and 1 non-example (what to avoid). Keep both under 40 words.`,
  },
  {
    name: "Self-critique pass",
    marker: "# Self-critique",
    apply: (p) =>
      p +
      `\n\n# Self-critique\nAfter drafting, re-read your own answer and list 3 specific ways it could be stronger. Then produce a revised final version that fixes them.`,
  },
  {
    name: "Output format lock",
    marker: "# Output Format",
    apply: (p) =>
      p +
      `\n\n# Output Format\nRespond in this exact structure:\n1. **Summary** — one sentence.\n2. **Deliverable** — the main output.\n3. **Notes** — 2-3 caveats or assumptions.\nDo not add any other sections or preambles.`,
  },
  {
    name: "Concision tightening",
    marker: "# Style Tighten",
    apply: (p) =>
      p +
      `\n\n# Style Tighten\nEliminate filler. Prefer specific verbs over adverbs. If a sentence can be cut without losing meaning, cut it. Aim for 20% shorter than your first instinct.`,
  },
  {
    name: "Audience calibration",
    marker: "# Audience",
    apply: (p) =>
      p +
      `\n\n# Audience\nAssume the reader is a smart non-expert. Define any jargon in-line the first time it appears. Prefer plain English over technical terms unless precision requires them.`,
  },
];

export function improvePrompt(currentPrompt) {
  if (!currentPrompt) return { prompt: currentPrompt, added: null, done: true };
  // Find the first sharpener not already present
  const next = SHARPENERS.find(
    (s) => !currentPrompt.includes(s.marker)
  );
  if (!next) {
    return { prompt: currentPrompt, added: null, done: true };
  }
  return {
    prompt: next.apply(currentPrompt),
    added: next.name,
    done: false,
  };
}

export const TOTAL_SHARPENERS = SHARPENERS.length;
