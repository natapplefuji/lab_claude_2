# Claude Code Playbook — Design Spec

**Date:** 2026-05-08  
**Status:** Approved

---

## Overview

A step-by-step learning playbook for developers who already know how to code but are new to Claude Code. The learner copies prompts from each chapter into Claude Code and progressively builds a real documentation website about Claude Code. By the end, they have both the skills and the site.

**Target audience:** Developers with coding experience, new to Claude Code  
**End product:** A working documentation site (React + Node.js/Express) displaying the Claude Code content they learned  
**Format:** README index + one sub-folder per chapter, each with copyable prompts

---

## Folder Structure

```
lab_claude_2/
├── README.md                        ← Main index: overview + chapter navigation
├── chapters/
│   ├── 00-getting-started/
│   │   └── README.md
│   ├── 01-core-workflow/
│   │   └── README.md
│   ├── 02-skills-superpowers/
│   │   └── README.md
│   ├── 03-multi-agent/
│   │   └── README.md
│   ├── 04-claude-api/
│   │   └── README.md
│   ├── 05-memory-system/
│   │   └── README.md
│   └── 06-hooks-settings/
│       └── README.md
├── docs/                            ← Spec and plan files generated during learning
├── frontend/                        ← React app (created in chapter 01)
└── backend/                         ← Node.js/Express server (created in chapter 01)
```

---

## Chapter Content & Progressive Build

Each chapter teaches a Claude Code concept and adds a concrete feature to the documentation site.

| Chapter | Concept taught | Added to project |
|---------|---------------|-----------------|
| 00 Getting Started | What Claude Code is, install, basic commands, project init | Creates full folder structure + main README |
| 01 Core Workflow | brainstorming → spec → plan → implement | Creates React app + Express server + homepage |
| 02 Skills & Superpowers | slash commands, skills, `/brainstorming`, `/writing-plans` | Adds sidebar navigation + chapter pages |
| 03 Multi-Agent | parallel agents, worktrees, dispatching | Adds search feature — frontend and backend built simultaneously via parallel agents |
| 04 Claude API | Anthropic SDK, prompt caching, tool use, streaming | Adds "Ask Claude" widget — learner can ask Claude about content they've read |
| 05 Memory System | memory files, MEMORY.md, cross-session context | Adds progress tracking — Claude remembers which chapter the learner reached |
| 06 Hooks & Settings | hooks, settings.json, automated behaviors | Automates: format on save, run checks on commit |

---

## Chapter README Format

Every chapter follows the same structure so learners know what to expect:

1. **Overview** — what this chapter covers and what will be added to the project
2. **Concepts** — brief theory explanation (not a full tutorial, just enough context)
3. **Steps** — numbered prompts, each with:
   - The prompt itself in a copyable code block
   - A "What this does" explanation of what Claude will do
   - A "What to watch" note highlighting the Claude Code behavior to observe
4. **What you built** — summary of how the project changed after this chapter
5. **Next** — link to the next chapter

### Prompt block format

```markdown
### Step N: [Action title]

> **Copy this prompt into Claude Code:**
> ```
> [prompt text]
> ```
>
> **What this does:** [explanation of Claude's expected actions]
>
> **What to watch:** [Claude Code behavior to observe — e.g., how it plans before coding]
```

---

## Final Web Architecture

### Frontend (React + Vite + TypeScript) — `/frontend`

```
frontend/src/
├── components/
│   ├── Sidebar.jsx          ← chapter navigation list
│   ├── ChapterContent.jsx   ← renders markdown content
│   ├── SearchBar.jsx        ← search across chapters
│   └── AskClaude.jsx        ← Claude API chat widget
├── pages/
│   ├── Home.jsx             ← overview + chapter card list
│   └── Chapter.jsx          ← dynamic chapter page
└── App.jsx
```

### Backend (Node.js/Express + TypeScript) — `/backend`

```
backend/src/
├── routes/
│   ├── search.js            ← GET /api/search?q= — scans markdown, returns matches
│   └── claude.js            ← POST /api/ask — calls Anthropic SDK, streams response
└── index.js
```

### Data Flow

- **Chapter content:** Markdown files in `/chapters` served as static files via Express, fetched by React at runtime
- **Search:** `GET /api/search?q=` → backend scans markdown files → returns matched excerpts with chapter references
- **Ask Claude:** `POST /api/ask` → backend calls Anthropic SDK with prompt caching → streams response back to frontend

### UI Layout

```
┌─────────────────────────────────────────────────┐
│  Claude Code Playbook                    [Search]│
├──────────────┬──────────────────────────────────┤
│ 00 Getting   │                                  │
│    Started   │  # Chapter 01: Core Workflow     │
│ 01 Core ●    │                                  │
│    Workflow  │  Overview...                     │
│ 02 Skills    │                                  │
│ 03 Multi-    │  ### Step 1                      │
│    Agent     │  > Copy this prompt...           │
│ 04 API       │                                  │
│ 05 Memory    │  ┌─────────────────────────┐    │
│ 06 Hooks     │  │ Ask Claude about this   │    │
│              │  └─────────────────────────┘    │
└──────────────┴──────────────────────────────────┘
```

---

## Success Criteria

- Learner can open any chapter README and follow it without needing to read other files first (after chapter 00)
- Every prompt in every chapter works as written — no implicit setup steps missing
- After completing all chapters, the documentation site runs locally with: `npm run dev` (frontend) and `node src/index.js` (backend)
- The site displays all chapter content, search works, and the Ask Claude widget returns responses

---

## Out of Scope

- Deployment / hosting (learner runs locally only)
- Authentication or user accounts
- Mobile-responsive design (desktop-first is sufficient)
- Testing chapters (unit/integration tests for the docs site itself)
