# Practical AI Guide — PRD

## Problem Statement
A modern, responsive, dark-themed React app that teaches beginners to use AI effectively via practical workflows, a local prompt generator, a YouTube learning hub, an AI recommender, and a curated tool catalog. No backend, no auth, no DB — pure static React with JSON data.

## Personas
- AI-curious beginners
- Students, writers, content creators, job seekers, travelers, coders

## Design System
- Dark #0B0B0B base, mint #66E6D4 primary, Inter font
- Rounded 20px cards, glass-morphism sticky nav, subtle grid backdrop
- data-testid on every interactive & informational element

## Implemented — Iteration 1 (2026-02)
- Sticky Navbar + Footer (@PracticalAIGuide YouTube link)
- Home (hero + 3 feature cards + workflow preview strip)
- AI Workflows list (6 workflows, search + difficulty filter)
- Workflow Detail (goal, 5-step guide, tools explanation, tips, related, next-workflow)
- Prompt Studio (tool × task × tone × topic → structured prompt, copy/regenerate)
- Learn hub (YouTube channel: Start Here / Latest Videos / Latest Shorts)
- About + Privacy pages
- Sonner toasts; mobile hamburger menu

## Implemented — Iteration 2 (2026-02)
- **AI Solution Finder** (/solution-finder) — 3-question recommender → curated tool stack + workflow link (7 goals, 3 skill levels, 2 budgets)
- **Resources** (/resources) — searchable catalog of 10 AI tools across 6 categories
- **Learning Hub** (/learning-hub) — aggregator with 4 learning paths + beginner track + subscribe CTA
- **Local rule-based Improve Prompt** — 7 deterministic sharpeners (Reasoning, Clarify First, Examples, Self-critique, Output Format, Style Tighten, Audience) with x/7 counter; no LLM, no API
- **Navbar redesign** — Solution Finder promoted to primary; "More" dropdown for Learning Hub / Resources / About; mobile menu updated
- **Learn page updated** — @PracticalAIGuide handle, featured-video iframe when videoId present else beautiful placeholder, YouTube thumbnails for cards

## Testing
- Iteration 1: 20/21 checks passed (only failure was headless-Playwright clipboard limitation)
- Iteration 2: 14/14 test groups passed (100%)

## Backlog (P1/P2)
- P1: When the channel publishes videos, drop real videoIds into /app/frontend/src/data/youtube.json
- P2: Save-prompt-to-library (localStorage) — natural retention hook
- P2: Community-submitted workflow templates (Google Form → JSON pipeline)
- P2: Print-friendly workflow pages

## Next Tasks
- User review of iteration 2 additions
- Wire real YouTube videoIds when available
