import { useState } from "react";
import { toast } from "sonner";
import {
  Sparkles,
  Copy,
  RefreshCcw,
  Wand2,
  Check,
  Zap,
} from "lucide-react";
import templates from "@/data/promptTemplates.json";
import { improvePrompt, TOTAL_SHARPENERS } from "@/lib/improvePrompt";

const TOOLS = Object.keys(templates.tools);
const TASKS = Object.keys(templates.tasks);
const TONES = Object.keys(templates.tones);

function buildPrompt({ tool, task, tone, topic }) {
  const t = templates.tools[tool];
  const k = templates.tasks[task];
  const n = templates.tones[tone];
  const cleanTopic =
    topic && topic.trim()
      ? topic.trim()
      : "<describe your specific topic, audience, and goal here>";

  const lines = [
    `# Role`,
    t.framing,
    ``,
    `# Objective`,
    k.objective,
    ``,
    `# Topic`,
    cleanTopic,
    ``,
    `# Tone & Voice`,
    `Write in a ${tone.toLowerCase()} tone. ${n}`,
    ``,
    `# Instructions`,
    ...k.instructions.map((i, idx) => `${idx + 1}. ${i}`),
    ``,
    `# Style`,
    t.style,
    ``,
    `# Deliverable`,
    k.deliverable,
    ``,
    `# Constraints`,
    `- Do not hallucinate facts. If unsure, ask me a clarifying question first.`,
    `- Do not use filler phrases like "As an AI language model" or "Certainly!".`,
    `- Keep formatting consistent with the requested deliverable.`,
  ];
  return lines.join("\n");
}

export default function PromptStudio() {
  const [tool, setTool] = useState("ChatGPT");
  const [task, setTask] = useState("Writing");
  const [tone, setTone] = useState("Professional");
  const [topic, setTopic] = useState("");
  const [prompt, setPrompt] = useState("");
  const [copied, setCopied] = useState(false);
  const [pulse, setPulse] = useState(0);
  const [improveCount, setImproveCount] = useState(0);

  const generate = () => {
    const p = buildPrompt({ tool, task, tone, topic });
    setPrompt(p);
    setPulse((v) => v + 1);
    setCopied(false);
    setImproveCount(0);
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      toast.success("Prompt copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.error("Could not copy to clipboard");
    }
  };

  const runImprove = () => {
    if (!prompt) return;
    const { prompt: next, added, done } = improvePrompt(prompt);
    if (done) {
      toast.info(
        "Prompt is fully sharpened. Try Generate Another for a fresh start."
      );
      return;
    }
    setPrompt(next);
    setPulse((v) => v + 1);
    setImproveCount((c) => c + 1);
    toast.success(`Sharpened · added ${added}`);
  };

  return (
    <div
      className="max-w-7xl mx-auto px-6 lg:px-10 py-16"
      data-testid="prompt-studio-page"
    >
      <div className="max-w-3xl">
        <div className="text-[11px] uppercase tracking-[0.22em] text-[#66E6D4] font-semibold mb-4">
          ✨ AI Prompt Studio
        </div>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white"
          data-testid="prompt-studio-title"
        >
          Build a better prompt in{" "}
          <span className="text-[#66E6D4]">seconds.</span>
        </h1>
        <p className="mt-5 text-lg text-zinc-400 leading-relaxed">
          Pick a tool, a task, and a tone. Add your topic. We’ll assemble a
          structured, professional prompt tuned for the model you use.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* FORM */}
        <div className="lg:col-span-2">
          <div
            className="pag-card p-7 space-y-6"
            data-testid="prompt-studio-form"
          >
            <SelectField
              label="AI Tool"
              value={tool}
              onChange={setTool}
              options={TOOLS}
              testid="prompt-tool"
            />
            <SelectField
              label="Task"
              value={task}
              onChange={setTask}
              options={TASKS}
              testid="prompt-task"
            />
            <SelectField
              label="Tone"
              value={tone}
              onChange={setTone}
              options={TONES}
              testid="prompt-tone"
            />

            <div>
              <FieldLabel>Topic / context (optional)</FieldLabel>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. A LinkedIn post about switching from data analytics to ML engineering — 250 words, aimed at hiring managers."
                rows={4}
                className="pag-input w-full px-4 py-3 text-sm resize-none"
                data-testid="prompt-topic-input"
              />
            </div>

            <button
              onClick={generate}
              data-testid="prompt-generate-button"
              className="pag-btn-primary w-full py-3.5 text-sm inline-flex items-center justify-center gap-2"
            >
              <Zap size={15} />
              Generate Prompt
            </button>
          </div>

          <div className="mt-6 pag-card p-5 flex items-start gap-3">
            <Sparkles size={16} className="text-[#66E6D4] mt-0.5 shrink-0" />
            <p className="text-xs text-zinc-400 leading-relaxed">
              This studio runs entirely locally — no APIs, no data leaves
              your browser. It uses hand-tuned templates crafted for each
              tool’s strengths.
            </p>
          </div>
        </div>

        {/* OUTPUT */}
        <div className="lg:col-span-3">
          <div
            key={pulse}
            className="pag-card p-7 min-h-[560px] flex flex-col pag-fade-up"
            data-testid="prompt-output-card"
          >
            <div className="flex items-center justify-between mb-5 gap-3 flex-wrap">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-semibold mb-1">
                  Your prompt
                </div>
                <div className="text-lg font-semibold text-white tracking-tight">
                  {tool} · {task} · {tone}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={copyPrompt}
                  disabled={!prompt}
                  data-testid="prompt-copy-button"
                  className="pag-btn-secondary px-4 py-2 text-xs inline-flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-[#66E6D4]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copy
                    </>
                  )}
                </button>
                <button
                  onClick={generate}
                  disabled={!prompt}
                  data-testid="prompt-regenerate-button"
                  className="pag-btn-secondary px-4 py-2 text-xs inline-flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <RefreshCcw size={13} /> Generate Another
                </button>
                <button
                  onClick={runImprove}
                  disabled={!prompt}
                  data-testid="prompt-improve-button"
                  className="pag-btn-secondary px-4 py-2 text-xs inline-flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Wand2 size={13} className="text-[#66E6D4]" /> Improve
                  {improveCount > 0 && (
                    <span className="ml-1 mono text-[10px] text-[#66E6D4]">
                      {improveCount}/{TOTAL_SHARPENERS}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {prompt ? (
              <pre
                className="mono text-[13px] leading-relaxed text-zinc-200 whitespace-pre-wrap bg-black/40 border border-white/[0.06] rounded-xl p-5 flex-1 overflow-auto"
                data-testid="prompt-output-text"
              >
                {prompt}
              </pre>
            ) : (
              <div
                className="flex-1 flex flex-col items-center justify-center text-center px-6"
                data-testid="prompt-output-empty"
              >
                <div className="h-14 w-14 rounded-2xl bg-[#66E6D4]/10 border border-[#66E6D4]/25 flex items-center justify-center mb-5">
                  <Sparkles size={22} className="text-[#66E6D4]" />
                </div>
                <div className="text-white font-medium mb-2">
                  Your generated prompt appears here
                </div>
                <div className="text-sm text-zinc-500 max-w-xs">
                  Pick your options on the left and hit{" "}
                  <span className="text-zinc-300">Generate Prompt</span>. You
                  can copy it and drop it straight into your favorite AI
                  tool.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldLabel({ children }) {
  return (
    <label className="block text-[11px] uppercase tracking-[0.22em] text-zinc-400 font-semibold mb-2">
      {children}
    </label>
  );
}

function SelectField({ label, value, onChange, options, testid }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          data-testid={`${testid}-select`}
          className="pag-input w-full px-4 py-3 pr-10 text-sm appearance-none cursor-pointer"
        >
          {options.map((o) => (
            <option key={o} value={o} className="bg-[#131313]">
              {o}
            </option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </div>
  );
}
