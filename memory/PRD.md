# Practical AI Guide — PRD

## Problem Statement
A modern, responsive, dark-themed React app that teaches beginners to use AI effectively via practical workflows, a local prompt generator, a YouTube learning hub, a task-based AI Solution Finder, and a curated tool catalog. No backend, no auth, no DB — pure static React with JSON data.

## Design System
- Dark #0B0B0B base, mint #66E6D4 primary, Inter font
- Rounded 20px cards, glass-morphism sticky nav, subtle grid backdrop
- Warm orange accent (#FFA84C) reserved for warning cards (Common Mistakes)
- data-testid on every interactive & informational element

## Implemented — Iteration 1 (2026-02)
- Sticky Navbar + Footer, Home hero + 3 feature cards + workflow preview strip
- AI Workflows list + Workflow Detail (6 workflows)
- Prompt Studio (tool × task × tone × topic composer)
- Learn hub (YouTube channel embeds)
- About + Privacy pages, sonner toasts, mobile hamburger menu

## Implemented — Iteration 2 (2026-02)
- Resources page (searchable AI tool catalog, 10 tools × 6 categories)
- Learning Hub (aggregator with 4 learning paths)
- Local rule-based Improve Prompt (7 sharpeners, x/7 counter)
- YouTube channel handle wired to @PracticalAIGuide
- Navbar refactor with "More" dropdown

## Implemented — Iteration 3 (2026-02) — FLAGSHIP SOLUTION FINDER
- **Search-driven Solution Finder** as the new flagship at /solution-finder
- Big search box: "What do you want to accomplish today?"
- 7 example chips: Summarize a PDF, Write a professional email, Analyze Excel, Prepare for an interview, Study for an exam, Create a presentation, Create YouTube content
- Rich result page per task (Best AI Tool card with Difficulty + Pricing chips, 6-step workflow, ready-to-copy starter prompt with Refine-in-Lab shortcut, beginner tips, common mistakes with warning accent, related learning cards — tutorial/video placeholders + real workflow link when available, "Other tasks you might mean" strip)
- 8 rich task entries in /app/frontend/src/data/tasks.json (Summarize PDFs, Write Emails, Analyze Excel, Prepare Interview, Create Presentation, Study Faster, Research Topic, Create YouTube Videos)
- Modular architecture — adding a new task = adding one JSON entry, no component changes
- Keyword-based matcher in /app/frontend/src/lib/taskMatcher.js with category fallback for the "Others" strip
- 100% test pass (17/17 assertions), zero JS console errors

## Backlog (P1/P2)
- P1: Drop real YouTube videoIds into /app/frontend/src/data/youtube.json when the channel publishes
- P1: Expand tasks.json from 8 → 30+ tasks (structure is ready)
- P2: "Share my recommended AI stack" export
- P2: localStorage-backed prompt library
- P2: Optional AI-powered semantic search (would need Emergent Universal Key)

## Next Tasks
- User review of flagship Solution Finder
- Populate more tasks (Cold outreach, Design a logo, Write a cover letter, Learn a new language, etc.)
