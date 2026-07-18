# Practical AI Guide — PRD

## Problem Statement
Build a modern, responsive, dark-themed React web app that teaches beginners to use AI effectively via (a) practical multi-tool workflows, (b) a local prompt generator, and (c) YouTube learning hub. No backend, no auth, no DB. Static JSON.

## Personas
- AI-curious beginners
- Students, writers, content creators, job seekers

## Core Requirements (static)
- Sticky nav: Home / AI Workflows / Prompt Lab / Learn
- Home: Hero + 3 feature cards
- AI Workflows: 6 workflow cards + detail page per workflow
- Prompt Studio: tool/task/tone selection → generated prompt (copy, regen, improve)
- Learn: YouTube channel embed sections (placeholder-ready)
- Dark theme #0B0B0B, primary #66E6D4, Inter font, rounded cards, generous whitespace, subtle animations

## Implemented (2026-02)
- Full React SPA with react-router (7 routes)
- Static JSON for workflows and prompt templates
- Home, Workflows (list + detail), Prompt Studio, Learn, About, Privacy pages
- Sonner toast notifications
- Responsive layout w/ mobile menu
- data-testid attributes across all interactive/informational elements

## Backlog (P1/P2)
- P1: Real YouTube embed IDs when channel URL is provided
- P1: "Improve Prompt" second-pass logic (currently placeholder toast)
- P2: AI Tool Finder page
- P2: Blog page
- P2: Prompt Library (curated saved prompts)
- P2: Resources page

## Next Tasks
- User review and feedback
- Swap YouTube placeholders for real channel content when URL available
