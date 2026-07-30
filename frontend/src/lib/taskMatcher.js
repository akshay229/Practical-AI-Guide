import tasks from "@/data/tasks.json";

// Simple keyword-based matcher. Ranks by:
//  1. exact title / slug match
//  2. keyword substring hits in query (or query hits in keyword)
//  3. word overlap in the short description
export function findTasks(query, limit = 6) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return { top: null, others: [] };

  const scored = tasks.tasks.map((t) => {
    let score = 0;

    const title = t.title.toLowerCase();
    const slug = t.slug.toLowerCase();

    if (title === q || slug === q) score += 100;
    if (title.includes(q) || q.includes(title)) score += 40;
    if (slug.includes(q) || q.includes(slug.replace(/-/g, " "))) score += 30;

    for (const kw of t.keywords) {
      const k = kw.toLowerCase();
      if (q.includes(k)) score += 12;
      if (k.includes(q) && q.length >= 3) score += 6;
    }

    // Word overlap on tokens length >= 3
    const qTokens = q.split(/\s+/).filter((w) => w.length >= 3);
    const descTokens = (
      t.title + " " + t.shortDescription + " " + t.category
    )
      .toLowerCase()
      .split(/\W+/);
    for (const qt of qTokens) {
      if (descTokens.some((dt) => dt === qt)) score += 4;
      else if (descTokens.some((dt) => dt.includes(qt))) score += 1;
    }

    return { task: t, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const positive = scored.filter((s) => s.score > 0);
  if (positive.length === 0) return { top: null, others: [] };
  const top = positive[0].task;
  let others = positive.slice(1, limit).map((s) => s.task);
  // If we only matched one task, seed 'Others' with sibling tasks (same category first, then popular)
  if (others.length === 0) {
    others = tasks.tasks
      .filter((t) => t.slug !== top.slug)
      .sort((a, b) => {
        const aSame = a.category === top.category ? 0 : 1;
        const bSame = b.category === top.category ? 0 : 1;
        return aSame - bSame;
      })
      .slice(0, limit - 1);
  }
  return { top, others };
}

export function getTaskBySlug(slug) {
  return tasks.tasks.find((t) => t.slug === slug) || null;
}

export function allTasks() {
  return tasks.tasks;
}

export function allExamples() {
  return tasks.examples;
}
