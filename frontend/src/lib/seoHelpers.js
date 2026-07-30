import { allTasks } from "@/lib/taskMatcher";

const SITE_NAME = "Practical AI Guide";
const SITE_DESCRIPTION =
  "Learn AI the practical way — real workflows, better prompts, and honest tutorials.";

export function siteOrigin() {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "https://practicalaiguide.com";
}

export function taskUrl(slug) {
  return `${siteOrigin()}/solution-finder/${slug}`;
}

export function taskPageTitle(task) {
  // Format: "Summarize a PDF with AI | Practical AI Guide"
  return `${task.title} with AI | ${SITE_NAME}`;
}

export function taskPageDescription(task) {
  return `Learn the best AI tool, workflow, beginner tips and a ready-to-use prompt for ${task.title.toLowerCase()}. ${task.shortDescription}`;
}

// Auto-derive FAQs from task data so every task gets a rich FAQPage
// without hand-authoring FAQ entries in the JSON.
export function faqsForTask(task) {
  const tool = task.bestTool;
  const items = [
    {
      q: `Which AI tool is best to ${task.title.toLowerCase()}?`,
      a: `${tool.name} (${tool.vendor}) is the best starting point. ${tool.why}`,
    },
    {
      q: `How difficult is it to ${task.title.toLowerCase()} with AI?`,
      a: `Difficulty: ${tool.difficulty}. Pricing: ${tool.pricing}. Most beginners get a usable result in under 5 minutes.`,
    },
  ];
  if (task.commonMistakes?.[0]) {
    const m = task.commonMistakes[0];
    items.push({
      q: `What is the most common mistake beginners make?`,
      a: `${m.title}. ${m.detail}`,
    });
  }
  if (task.tips?.[0]) {
    items.push({
      q: `Any quick tip before I start?`,
      a: task.tips[0],
    });
  }
  return items;
}

export function buildHowToJsonLd(task) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to ${task.title.toLowerCase()} with AI`,
    description: task.shortDescription,
    totalTime: "PT30M",
    tool: [
      {
        "@type": "HowToTool",
        name: task.bestTool.name,
      },
    ],
    step: task.workflow.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.detail,
    })),
    url: taskUrl(task.slug),
  };
}

export function buildFaqJsonLd(task) {
  const faqs = faqsForTask(task);
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: siteOrigin(),
    sameAs: ["https://www.youtube.com/@PracticalAIGuide"],
    description: SITE_DESCRIPTION,
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: siteOrigin(),
    description: SITE_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteOrigin()}/solution-finder?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      item: it.href ? `${siteOrigin()}${it.href}` : undefined,
    })),
  };
}

// Related tasks by category (same category first, then any). Excludes current.
export function relatedTasksForSlug(slug, count = 4) {
  const all = allTasks();
  const current = all.find((t) => t.slug === slug);
  if (!current) return [];
  const sameCat = all.filter(
    (t) => t.slug !== slug && t.category === current.category
  );
  const others = all.filter(
    (t) => t.slug !== slug && t.category !== current.category
  );
  return [...sameCat, ...others].slice(0, count);
}
