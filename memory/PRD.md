# Practical AI Guide — PRD

## Problem Statement
Modern, responsive, dark-themed React SPA that teaches beginners to use AI effectively — via practical workflows, a task-based AI Solution Finder (now with SEO-friendly per-task URLs), a local prompt generator, a curated tool catalog, and a YouTube learning hub. Fully static — no backend, no auth, no DB.

## Design System
- Dark #0B0B0B base, mint #66E6D4 primary, Inter font
- Rounded 20px cards, glass-morphism sticky nav, subtle grid backdrop
- Warm orange (#FFA84C) accent for warning cards
- data-testid on every interactive & informational element

## Implemented — Iterations 1-3 (2026-02)
- Sticky Navbar + Footer, Home, AI Workflows list + detail (6 workflows)
- Prompt Studio with local 7-step Improve Prompt sharpener
- Learn hub (@PracticalAIGuide YouTube, auto-embed when videoIds present)
- Resources catalog (10 tools × 6 categories)
- Learning Hub aggregator
- Search-driven Solution Finder flagship (single-page task rendering)
- 8 rich task entries in tasks.json

## Implemented — Iteration 4 (2026-02) — SEO & DEDICATED TASK URLS
- **Per-task routes**: /solution-finder/:slug renders each task on its own page (all 8 tasks discoverable)
- **Search page navigates on click**: URL updates via useSearchParams (?q=), form-submit navigates to top match, chips navigate to correct task via slug-first then keyword-fallback matcher
- **Dynamic SEO** via `useSeo` hook: document title, meta description, canonical link, Open Graph, Twitter Card auto-updated per route (no dependency added)
- **JSON-LD structured data**: HowTo + FAQPage (auto-derived from bestTool + mistakes + tips) + BreadcrumbList + Organization on task pages; WebSite + Organization on search page
- **Breadcrumbs**: Home > AI Solution Finder > Task, all clickable
- **Related tasks strip** — 4 cards, category-first ordering
- **404 route**: Friendly page with 4 suggestion cards + back-to-finder CTA + proper page title
- **Search page URL sync**: typed query mirrored to `?q=` param (debounced 200ms)
- **Zero new dependencies** — pure DOM head manipulation via a small hook

## Testing
- Iteration 1: 20/21 pass (headless clipboard limitation only)
- Iteration 2: 14/14 groups pass (100%)
- Iteration 3: 17/17 assertions pass (100%)
- Iteration 4: 14/15 pass initially; 1 HIGH-priority chip-navigation bug fixed (slug-first + keyword-fallback in pickExample); 8th example "Research a topic" added

## Backlog (P1/P2)
- P1: Drop real YouTube videoIds into youtube.json
- P1: Expand tasks.json (30+ tasks — structure is stable, only JSON changes needed)
- P2: sitemap.xml + robots.txt for crawler discovery
- P2: "Share my AI stack" export (PNG or shareable link)
- P2: localStorage-backed prompt library
- P2: Semantic search (Emergent Universal Key optional)

## Next Tasks
- User review of iteration 4
