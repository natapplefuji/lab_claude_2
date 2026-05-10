# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Repo Is

A hands-on Claude Code learning playbook. Learners follow chapter-by-chapter prompts to progressively build a documentation website about Claude Code. The playbook content (markdown) lives here; the web app itself is built by the learner while following it.

## Project Structure

```
lab_claude_2/
├── chapters/          ← 12 chapter READMEs (the playbook content; chapter 11 "output-styles" has been removed)
├── docs/superpowers/  ← specs and plans generated during development
│   ├── specs/         ← brainstorming output
│   └── plans/         ← implementation plans
├── frontend/          ← React + Vite + TypeScript app (built by learner in ch05)
└── backend/           ← Node.js + Express + TypeScript server (built by learner in ch05)
```

## Tech Stack (Learner-Built Site)

**Frontend** — React 18 + Vite + TypeScript, dev server on port 5173  
**Backend** — Node.js + Express + TypeScript, server on port 3001

## Run Commands (once learner has built the app)

```bash
# Frontend
cd frontend && npm run dev       # dev server (port 5173)
cd frontend && npm run build     # production build

# Backend
cd backend && npx ts-node src/index.ts   # dev server (port 3001)
cd backend && npx tsc                    # compile TypeScript
```

## Conventions

- **Language**: Thai for UI-facing text, English for all code and comments
- **Chapter format**: Every chapter README must have five sections in order — Overview, Concepts, Steps, What You Built, Next
- **Step blocks**: Each Step must contain a prompt code block, a "What this does" line, and a "What to watch" line
- **Docs path**: Specs go in `docs/superpowers/specs/`, plans go in `docs/superpowers/plans/`

## Installed Plugins

- `superpowers@claude-plugins-official` — provides brainstorming, writing-plans, systematic-debugging, and other workflow skills
