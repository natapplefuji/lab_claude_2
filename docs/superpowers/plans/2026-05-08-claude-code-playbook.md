# Claude Code Playbook Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a step-by-step Claude Code learning playbook where developers copy prompts chapter-by-chapter and progressively build a real documentation website.

**Architecture:** 8 markdown chapters under `/chapters`, each with copyable prompts that incrementally add features to a React + Express docs site. Main `README.md` acts as navigation index. The playbook content (markdown) is what gets implemented here — the web app itself is built by the learner while following the playbook.

**Tech Stack:** Markdown (playbook content), React + Vite + TypeScript (learner builds this in ch01), Node.js/Express + TypeScript (learner builds this in ch01), Anthropic SDK (learner adds in ch04)

---

## File Map

| File | Responsibility |
|------|---------------|
| `README.md` | Main index — overview, prerequisites, chapter navigation |
| `chapters/00-getting-started/README.md` | What Claude Code is, install, first commands, init project |
| `chapters/01-core-workflow/README.md` | brainstorming → spec → plan → implement workflow |
| `chapters/02-skills-superpowers/README.md` | Slash commands, skills, superpowers |
| `chapters/03-multi-agent/README.md` | Parallel agents, worktrees, dispatch |
| `chapters/04-claude-api/README.md` | Anthropic SDK, prompt caching, streaming |
| `chapters/05-memory-system/README.md` | Memory files, MEMORY.md, cross-session context |
| `chapters/06-hooks-settings/README.md` | Hooks, settings.json, automated behaviors |

---

## Task 1: Main README + Folder Scaffold

**Files:**
- Create: `README.md`
- Create: `chapters/` (directory)
- Create: `frontend/.gitkeep`
- Create: `backend/.gitkeep`

- [ ] **Step 1: Create folder structure**

```bash
mkdir -p chapters/00-getting-started
mkdir -p chapters/01-core-workflow
mkdir -p chapters/02-skills-superpowers
mkdir -p chapters/03-multi-agent
mkdir -p chapters/04-claude-api
mkdir -p chapters/05-memory-system
mkdir -p chapters/06-hooks-settings
mkdir -p frontend
mkdir -p backend
```

- [ ] **Step 2: Create main README.md**

```markdown
# Claude Code Playbook

เรียน Claude Code แบบ hands-on — สร้าง project จริงทีละ step

## เกี่ยวกับ Playbook นี้

Playbook นี้สอนการใช้ Claude Code โดยการสร้าง **documentation website** เกี่ยวกับ Claude Code ไปพร้อมกัน ทุก chapter จะมี prompt พร้อม copy ไปวางใน Claude Code ได้เลย

เมื่อเรียนจบทุก chapter คุณจะได้:
- ทักษะการใช้ Claude Code แบบ end-to-end
- Website จริงที่ทำงานได้ (React + Node.js) ที่สร้างด้วย Claude Code

## Prerequisites

- Node.js 18+ ติดตั้งแล้ว
- Git ติดตั้งแล้ว
- Claude Code ติดตั้งแล้ว (`npm install -g @anthropic-ai/claude-code`)
- มีพื้นฐาน JavaScript / React บ้าง

## Chapters

| # | Chapter | เรียนอะไร | เพิ่มอะไรใน project |
|---|---------|-----------|-------------------|
| 00 | [Getting Started](chapters/00-getting-started/README.md) | Claude Code คืออะไร, ติดตั้ง, คำสั่งพื้นฐาน | สร้าง folder structure ทั้งหมด |
| 01 | [Core Workflow](chapters/01-core-workflow/README.md) | brainstorming → plan → implement | React app + Express server + homepage |
| 02 | [Skills & Superpowers](chapters/02-skills-superpowers/README.md) | Slash commands, skills | Sidebar navigation + chapter pages |
| 03 | [Multi-Agent](chapters/03-multi-agent/README.md) | Parallel agents, worktrees | Search feature |
| 04 | [Claude API](chapters/04-claude-api/README.md) | Anthropic SDK, caching, streaming | "Ask Claude" widget |
| 05 | [Memory System](chapters/05-memory-system/README.md) | Memory files, cross-session context | Progress tracking |
| 06 | [Hooks & Settings](chapters/06-hooks-settings/README.md) | Hooks, settings.json | Automated behaviors |

## วิธีใช้ Playbook

1. เปิด terminal ใน folder นี้
2. รัน `claude` เพื่อเปิด Claude Code
3. เปิด chapter README ที่ต้องการ
4. Copy prompt แต่ละ step ไปวางใน Claude Code
5. อ่าน "What to watch" เพื่อเข้าใจว่า Claude ทำอะไรอยู่

## Project Structure

```
lab_claude_2/
├── README.md          ← คุณอยู่ที่นี่
├── chapters/          ← เนื้อหา playbook ทีละ chapter
├── docs/              ← spec และ plan ที่เกิดขึ้นระหว่างเรียน
├── frontend/          ← React app (สร้างใน chapter 01)
└── backend/           ← Node.js/Express (สร้างใน chapter 01)
```
```

- [ ] **Step 3: Create .gitkeep files**

```bash
touch frontend/.gitkeep
touch backend/.gitkeep
```

- [ ] **Step 4: Verify structure**

```bash
ls -R chapters/
```

Expected output: 7 chapter directories listed

- [ ] **Step 5: Commit**

```bash
git add README.md frontend/.gitkeep backend/.gitkeep chapters/
git commit -m "feat: add main README and project scaffold"
```

---

## Task 2: Chapter 00 — Getting Started

**Files:**
- Create: `chapters/00-getting-started/README.md`

- [ ] **Step 1: Create chapter file**

```markdown
# Chapter 00: Getting Started

## Overview

เรียนรู้ว่า Claude Code คืออะไร ทำงานอย่างไร และเริ่มต้นใช้งานได้ทันที

**เมื่อจบ chapter นี้คุณจะได้:** folder structure พร้อมสำหรับ build docs site

---

## Concepts

### Claude Code คืออะไร?

Claude Code คือ AI coding assistant ที่ทำงานใน terminal โดยตรง ต่างจาก chatbot ทั่วไปตรงที่ Claude Code:

- **อ่านไฟล์จริง** — เข้าถึง codebase ของคุณได้โดยตรง
- **รัน commands** — สั่ง git, npm, test ได้เอง
- **เขียนและแก้ไขไฟล์** — สร้างและแก้ code ได้โดยตรง
- **จำ context** — รู้ว่าคุณกำลังทำอะไรอยู่ตลอด session

### วิธีติดตั้ง

```bash
npm install -g @anthropic-ai/claude-code
```

จากนั้นรัน:

```bash
claude
```

### คำสั่งพื้นฐาน

| คำสั่ง | ทำอะไร |
|--------|---------|
| `claude` | เปิด Claude Code ใน folder ปัจจุบัน |
| `/help` | ดู commands ทั้งหมด |
| `/clear` | ล้าง conversation |
| `Ctrl+C` | หยุด Claude |
| `Escape` | ยกเลิก response ที่กำลัง generate |

---

## Steps

### Step 1: เปิด Claude Code

เปิด terminal ใน folder `lab_claude_2` แล้วรัน:

```bash
claude
```

---

### Step 2: ดู Tools ที่ Claude มี

> **Copy this prompt into Claude Code:**
> ```
> Show me all the tools you have access to. List each tool name 
> with a one-sentence description of what it does. I want to 
> understand your full capabilities before we start building.
> ```
>
> **What this does:** Claude จะ list tools ทั้งหมดที่มี เช่น Read, Edit, Write, Bash, Glob, Grep
>
> **What to watch:** สังเกตว่า Claude มีทั้ง tools สำหรับอ่านไฟล์, เขียนไฟล์, และรัน commands — ไม่ใช่แค่ตอบคำถาม

---

### Step 3: Initialize Project Structure

> **Copy this prompt into Claude Code:**
> ```
> I'm starting a new project to build a Claude Code documentation 
> website. The project is already set up in this folder. 
> 
> Please read all files and folders here and give me a summary 
> of the current structure. Then tell me what we'll be building 
> together as we go through this playbook.
> ```
>
> **What this does:** Claude จะอ่านไฟล์ทั้งหมดใน folder และ summarize project
>
> **What to watch:** สังเกตว่า Claude ใช้ Glob หรือ Read tools เพื่ออ่านโครงสร้างก่อน แล้วค่อยตอบ — ไม่ได้เดาจาก training data

---

### Step 4: ทำความรู้จัก CLAUDE.md

> **Copy this prompt into Claude Code:**
> ```
> Create a CLAUDE.md file in the root of this project. 
> It should document:
> 1. What this project is (Claude Code learning playbook)
> 2. The tech stack (React + Vite frontend, Node.js/Express backend)
> 3. How to run the project once it's built (npm commands)
> 4. Any conventions we should follow
> ```
>
> **What this does:** Claude จะสร้าง CLAUDE.md ซึ่งเป็นไฟล์ที่ Claude อ่านทุก session เพื่อจำ context ของ project
>
> **What to watch:** CLAUDE.md คือ "permanent memory" ของ project — Claude จะอ้างอิงไฟล์นี้ทุกครั้งที่เปิด session ใหม่

---

## What You Built

หลังจาก chapter นี้:
- เข้าใจว่า Claude Code ทำงานอย่างไร
- มี CLAUDE.md ที่เก็บ context ของ project
- พร้อมเริ่ม build จริงใน chapter ถัดไป

---

## Next

→ [Chapter 01: Core Workflow](../01-core-workflow/README.md)
```

- [ ] **Step 2: Verify chapter format**

Open the file and confirm it has all 5 required sections: Overview, Concepts, Steps, What You Built, Next. Each Step block must have: prompt in code block, "What this does", "What to watch".

- [ ] **Step 3: Commit**

```bash
git add chapters/00-getting-started/README.md
git commit -m "feat: add chapter 00 getting started"
```

---

## Task 3: Chapter 01 — Core Workflow

**Files:**
- Create: `chapters/01-core-workflow/README.md`

- [ ] **Step 1: Create chapter file**

```markdown
# Chapter 01: Core Workflow

## Overview

เรียนรู้ workflow หลักของ Claude Code: **brainstorming → spec → plan → implement**
นี่คือ workflow ที่ใช้สร้างทุกอย่างใน playbook นี้

**เมื่อจบ chapter นี้คุณจะได้:**
- React app ใน `/frontend` พร้อม homepage
- Express server ใน `/backend` พร้อม health check endpoint

---

## Concepts

### The Core Workflow

```
ความคิด → /brainstorming → spec doc → /writing-plans → plan doc → implement
```

| ขั้นตอน | ทำอะไร | Output |
|---------|---------|--------|
| `/brainstorming` | สำรวจ requirements, ตั้งคำถาม, เสนอ approaches | spec doc |
| `/writing-plans` | แปลง spec เป็น task-by-task plan | plan doc |
| Implement | ทำตาม plan ทีละ task | working code |

ข้อดีของ workflow นี้: Claude มี context ชัดเจนก่อน code — ลด hallucination, ลด back-and-forth

---

## Steps

### Step 1: Brainstorm ด้วย /brainstorming Skill

> **Copy this prompt into Claude Code:**
> ```
> /brainstorming
> 
> I want to build a documentation website for this Claude Code 
> playbook. The site should:
> - Display chapters from the /chapters folder as readable pages
> - Have a sidebar showing all chapters
> - Use React (Vite + TypeScript) for frontend and Node.js/Express + TypeScript for backend
> - Serve markdown content from the /chapters folder
> 
> Let's design this together.
> ```
>
> **What this does:** เรียก brainstorming skill ซึ่งจะถามคำถาม clarifying ทีละข้อ เสนอ 2-3 approaches แล้วเขียน spec doc ไปที่ `/docs/superpowers/specs/`
>
> **What to watch:** Claude จะถามก่อน implement — นี่คือความแตกต่างจาก "just do it" prompt ใน brainstorming mode Claude ต้องการเข้าใจ requirements ก่อนเสมอ

---

### Step 2: สร้าง Implementation Plan ด้วย /writing-plans Skill

หลังจาก brainstorming เสร็จและ approve spec แล้ว:

> **Copy this prompt into Claude Code:**
> ```
> /writing-plans
> ```
>
> **What this does:** แปลง spec ที่เพิ่งเขียนเป็น implementation plan พร้อม tasks, file paths, และ code ใน `/docs/superpowers/plans/`
>
> **What to watch:** Plan จะมี checkbox tasks ทีละ step พร้อม code จริง ไม่ใช่แค่ description — Claude เขียน plan ที่ตัวเองจะทำตามได้ทันที

---

### Step 3: Implement — สร้าง Frontend

> **Copy this prompt into Claude Code:**
> ```
> Let's implement the plan. Start with setting up the React 
> frontend. Create a Vite React TypeScript app in /frontend with:
> - A HomePage that shows the title "Claude Code Playbook" 
>   and a list of chapters as clickable cards
> - React Router for navigation
> - A basic CSS reset (no UI framework needed)
> - Strict TypeScript config (tsconfig.json with strict: true)
> 
> Don't start the dev server yet, just scaffold the files.
> ```
>
> **What this does:** Claude จะสร้าง React app structure ทั้งหมดใน `/frontend`
>
> **What to watch:** Claude จะอ่านไฟล์ที่มีอยู่ก่อน ไม่ overwrite งานที่ทำไปแล้ว สังเกต Read/Glob tools ที่ถูกเรียกก่อน Write

---

### Step 4: Implement — สร้าง Backend

> **Copy this prompt into Claude Code:**
> ```
> Now set up the Express + TypeScript backend in /backend with:
> - GET /api/health → returns { status: "ok" }
> - GET /api/chapters → returns list of chapter metadata 
>   (id, title, path) read from the /chapters folder
> - Static file serving for the /chapters markdown files
> - CORS enabled for localhost:5173
> 
> Include a package.json with start and build scripts (ts-node for dev, tsc for build).
> Use TypeScript strict mode with proper types for all route handlers.
> ```
>
> **What this does:** Claude จะสร้าง Express server พร้อม endpoints ที่ frontend จะเรียกใช้
>
> **What to watch:** Claude จะอ่าน folder structure ของ `/chapters` ก่อนเขียน code เพื่อให้ path ถูกต้อง

---

### Step 5: ทดสอบ

> **Copy this prompt into Claude Code:**
> ```
> Install dependencies and start both servers. 
> Frontend on port 5173, backend on port 3001. 
> Tell me what URLs to open to verify everything works.
> ```
>
> **What this does:** Claude จะรัน `npm install` และ `npm run dev` ใน frontend และ backend
>
> **What to watch:** ถ้ามี error Claude จะอ่าน error message แล้วแก้เอง — ดู loop ของ run → read error → fix → run again

---

## What You Built

หลังจาก chapter นี้:
- `/frontend` — React app พร้อม homepage และ chapter list
- `/backend` — Express server พร้อม `/api/chapters` endpoint
- `/docs/superpowers/specs/` — spec doc จาก brainstorming
- `/docs/superpowers/plans/` — implementation plan

---

## Next

→ [Chapter 02: Skills & Superpowers](../02-skills-superpowers/README.md)
```

- [ ] **Step 2: Verify all prompt blocks are complete**

Check: every Step section has a prompt code block, "What this does", and "What to watch". No vague instructions.

- [ ] **Step 3: Commit**

```bash
git add chapters/01-core-workflow/README.md
git commit -m "feat: add chapter 01 core workflow"
```

---

## Task 4: Chapter 02 — Skills & Superpowers

**Files:**
- Create: `chapters/02-skills-superpowers/README.md`

- [ ] **Step 1: Create chapter file**

```markdown
# Chapter 02: Skills & Superpowers

## Overview

เรียนรู้ Slash Commands และ Skills — ตัวที่ทำให้ Claude Code ทำงานแบบมีโครงสร้างและ consistent

**เมื่อจบ chapter นี้คุณจะได้:**
- Sidebar navigation ใน docs site ที่ link ไปแต่ละ chapter
- Chapter content pages ที่ render markdown ได้

---

## Concepts

### Slash Commands คืออะไร?

Slash commands เป็น shortcuts ที่เรียก built-in behaviors ของ Claude Code:

| Command | ทำอะไร |
|---------|---------|
| `/help` | ดู commands ทั้งหมด |
| `/clear` | ล้าง conversation history |
| `/config` | แก้ไข settings |
| `/memory` | ดู/แก้ไข memory |
| `/review` | review code บน current branch |

### Skills คืออะไร?

Skills คือ workflows ที่ซับซ้อนกว่า — เมื่อเรียก skill Claude จะทำตาม step-by-step process ที่ออกแบบมาแล้ว:

| Skill | เรียกด้วย | ทำอะไร |
|-------|-----------|---------|
| brainstorming | `/brainstorming` | สำรวจ requirements → spec |
| writing-plans | `/writing-plans` | spec → implementation plan |
| systematic-debugging | `/systematic-debugging` | debug แบบมีขั้นตอน |
| code-review | `/code-review` | review code ก่อน merge |

### ดู Skills ทั้งหมดที่มี

```bash
ls ~/.claude/plugins/
```

---

## Steps

### Step 1: List Skills ที่มีทั้งหมด

> **Copy this prompt into Claude Code:**
> ```
> List all the skills and slash commands you have available. 
> For each skill, tell me: what it does, when I should use it, 
> and what the command to invoke it is.
> ```
>
> **What this does:** Claude จะ list skills ทั้งหมดที่ install อยู่
>
> **What to watch:** Skills เป็น markdown files ที่ Claude อ่านเมื่อถูกเรียก — ไม่ใช่ hardcoded behavior แปลว่า skills สามารถ customize ได้

---

### Step 2: Brainstorm Sidebar Feature

> **Copy this prompt into Claude Code:**
> ```
> /brainstorming
> 
> I want to add a sidebar to the docs site that:
> - Shows all chapters in a vertical list
> - Highlights the currently active chapter
> - Is visible on all pages
> - Fetches chapter list from GET /api/chapters
> 
> The site already has React Router set up.
> ```
>
> **What this does:** เรียก brainstorming skill สำหรับ sidebar feature
>
> **What to watch:** สังเกตว่า Claude จะอ่าน code ที่มีอยู่ก่อน (`/frontend/src`) เพื่อเข้าใจ structure ก่อน brainstorm — ไม่ ignore existing code

---

### Step 3: Implement Sidebar

หลังจาก brainstorming approve แล้ว:

> **Copy this prompt into Claude Code:**
> ```
> Let's implement the sidebar. Create a Sidebar component that:
> - Fetches from GET /api/chapters on mount
> - Renders chapter links using React Router <Link>
> - Highlights the active chapter based on current URL
> - Is included in App.jsx as a persistent layout element
> ```
>
> **What this does:** Claude จะสร้าง `Sidebar.jsx` และ integrate เข้ากับ App.jsx
>
> **What to watch:** Claude จะอ่าน App.jsx ก่อน แล้วแก้ไขเฉพาะส่วนที่จำเป็น ไม่ rewrite ทั้งไฟล์

---

### Step 4: Add Chapter Content Pages

> **Copy this prompt into Claude Code:**
> ```
> Add a ChapterPage that:
> - Reads the chapter slug from the URL params
> - Fetches the chapter markdown from the backend 
>   (GET /api/chapters/:slug/content)
> - Renders it as HTML using a markdown parser (use marked.js)
> 
> Also add the /api/chapters/:slug/content route to the backend 
> that reads the corresponding README.md file from /chapters.
> ```
>
> **What this does:** สร้าง dynamic page สำหรับแต่ละ chapter + backend route
>
> **What to watch:** Claude จะ coordinate ทั้ง frontend และ backend ใน response เดียว — ดูว่า Claude track dependencies ระหว่าง 2 codebase ยังไง

---

### Step 5: ทดสอบ Navigation

> **Copy this prompt into Claude Code:**
> ```
> Start both servers and verify:
> 1. The sidebar shows all 7 chapters
> 2. Clicking a chapter navigates to its page
> 3. The active chapter is highlighted in the sidebar
> 
> Fix any issues you find.
> ```
>
> **What this does:** Claude จะรันทั้ง servers และ verify ว่าทุกอย่างทำงาน
>
> **What to watch:** ถ้ามีปัญหา Claude จะ debug อย่างเป็นระบบ — อ่าน error, ตรวจ network, แก้ root cause

---

## What You Built

หลังจาก chapter นี้:
- `Sidebar.jsx` — navigation component พร้อม active state
- `ChapterPage.jsx` — renders markdown content จาก backend
- `/api/chapters/:slug/content` — endpoint ส่ง markdown content

---

## Next

→ [Chapter 03: Multi-Agent](../03-multi-agent/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/02-skills-superpowers/README.md
git commit -m "feat: add chapter 02 skills and superpowers"
```

---

## Task 5: Chapter 03 — Multi-Agent

**Files:**
- Create: `chapters/03-multi-agent/README.md`

- [ ] **Step 1: Create chapter file**

```markdown
# Chapter 03: Multi-Agent & Parallel Agents

## Overview

เรียนรู้วิธี dispatch หลาย agents ทำงานพร้อมกัน — เพิ่ม speed และ จัดการ tasks ที่ independent ได้พร้อมกัน

**เมื่อจบ chapter นี้คุณจะได้:**
- Search feature ที่ค้นหาข้ามทุก chapters ได้
- Frontend SearchBar component + Backend search API — build พร้อมกันด้วย parallel agents

---

## Concepts

### Multi-Agent คืออะไร?

แทนที่จะให้ Claude ทำทีละอย่าง เราสามารถ dispatch หลาย sub-agents ทำงาน parallel ได้:

```
Main Claude
├── Agent A: build SearchBar component (frontend)
└── Agent B: build search API route (backend)
         ↓
    ทั้งคู่ทำพร้อมกัน เร็วกว่าทำทีละอย่าง
```

### เมื่อไรควรใช้ Parallel Agents?

ใช้เมื่อ tasks เป็น **independent** — ทำได้โดยไม่ต้องรอกัน:
- Frontend component กับ Backend route ที่ interface ตกลงกันแล้ว
- หลายๆ chapter ที่แก้พร้อมกัน
- Tests กับ Implementation ที่แยก codebase

**ไม่ควรใช้** เมื่อ task B ต้องรอ output จาก task A

### Git Worktrees

สำหรับ parallel work ที่ต้องแก้ไฟล์เดียวกัน Claude ใช้ git worktrees เพื่อ isolate changes:

```bash
git worktree add ../feature-branch feature-branch
```

---

## Steps

### Step 1: ออกแบบ Search Interface ก่อน Dispatch

> **Copy this prompt into Claude Code:**
> ```
> I want to add search to the docs site. Before we build it, 
> let's agree on the interface:
> 
> - Frontend calls: GET /api/search?q=<query>
> - Backend returns: array of { chapterId, chapterTitle, excerpt, matchLine }
> - Frontend shows results as a dropdown below the search input
> 
> Does this interface make sense? Any issues you can foresee?
> ```
>
> **What this does:** ตกลง API contract ก่อน dispatch — agents จะทำงาน independent ได้โดยไม่ต้อง communicate กัน
>
> **What to watch:** Claude อาจ suggest ปรับ interface — รับฟัง เพราะ Claude มองเห็น codebase ทั้งหมดแล้ว

---

### Step 2: Dispatch Parallel Agents

> **Copy this prompt into Claude Code:**
> ```
> Now let's build the search feature using parallel agents.
> 
> Dispatch two agents simultaneously:
> 
> Agent 1 (Frontend): Create SearchBar.jsx component that:
> - Has a text input that calls GET /api/search?q= on change (debounced 300ms)
> - Shows results as a dropdown with chapterTitle and excerpt
> - Clicking a result navigates to that chapter
> - Add it to the top of the Sidebar component
> 
> Agent 2 (Backend): Create /api/search route that:
> - Takes query param q
> - Scans all README.md files in /chapters for the query (case-insensitive)
> - Returns up to 10 results with { chapterId, chapterTitle, excerpt, matchLine }
> 
> Both agents should work from the interface we just agreed on.
> ```
>
> **What this does:** Claude จะ dispatch 2 sub-agents ทำงาน parallel — frontend และ backend พร้อมกัน
>
> **What to watch:** สังเกต output ของแต่ละ agent มา interleave กัน Claude หลัก track progress ของทั้งคู่

---

### Step 3: Review และ Integrate

> **Copy this prompt into Claude Code:**
> ```
> Both agents are done. Please review their output:
> 1. Does the SearchBar call the correct endpoint?
> 2. Does the backend return the format the frontend expects?
> 3. Are there any integration issues?
> 
> Fix any mismatches and start both servers to test.
> ```
>
> **What this does:** Claude จะอ่านผลงานของ agents ทั้งสองและ verify integration
>
> **What to watch:** นี่คือขั้นตอน "integration review" — agents ทำแยกกัน แต่ main Claude รับผิดชอบ integration

---

### Step 4: ทดสอบ Search

> **Copy this prompt into Claude Code:**
> ```
> Test the search feature:
> 1. Search for "brainstorming" — should return results from chapter 01 and 02
> 2. Search for "parallel" — should return results from chapter 03
> 3. Search for "zzznoresults" — should show empty state gracefully
> 
> Fix any issues found.
> ```
>
> **What this does:** ทดสอบ edge cases — results found, not found, และ error handling
>
> **What to watch:** Claude จะ fix bugs ที่เจอระหว่าง test โดยอัตโนมัติ

---

## What You Built

หลังจาก chapter นี้:
- `SearchBar.jsx` — search input พร้อม dropdown results
- `/api/search` — backend route ที่ scan markdown files
- ประสบการณ์ใช้ parallel agents สร้าง feature 2 ฝั่งพร้อมกัน

---

## Next

→ [Chapter 04: Claude API](../04-claude-api/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/03-multi-agent/README.md
git commit -m "feat: add chapter 03 multi-agent"
```

---

## Task 6: Chapter 04 — Claude API Integration

**Files:**
- Create: `chapters/04-claude-api/README.md`

- [ ] **Step 1: Create chapter file**

```markdown
# Chapter 04: Claude API Integration

## Overview

เรียนรู้วิธีเอา Claude API มาใส่ใน project จริง — ใช้ Anthropic SDK, prompt caching, และ streaming

**เมื่อจบ chapter นี้คุณจะได้:**
- "Ask Claude" widget ใน docs site — ถาม Claude เกี่ยวกับเนื้อหาที่กำลังอ่านได้

---

## Concepts

### Anthropic SDK

```bash
npm install @anthropic-ai/sdk
```

การเรียก API พื้นฐาน:

```javascript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const response = await client.messages.create({
  model: 'claude-sonnet-4-6',
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Hello' }]
});
```

### Prompt Caching

เมื่อส่ง context เดิมซ้ำๆ (เช่น chapter content เป็น system prompt) ใช้ caching ประหยัด cost:

```javascript
{
  role: 'user',
  content: [
    {
      type: 'text',
      text: chapterContent,
      cache_control: { type: 'ephemeral' }  // cache ส่วนนี้
    },
    {
      type: 'text', 
      text: userQuestion   // ส่วนนี้ไม่ cache (เปลี่ยนทุก request)
    }
  ]
}
```

### Streaming

แทนที่จะรอ response ทั้งหมด ใช้ streaming แสดง token ทีละตัว:

```javascript
const stream = client.messages.stream({ ... });
for await (const chunk of stream) {
  if (chunk.type === 'content_block_delta') {
    res.write(chunk.delta.text);
  }
}
```

---

## Steps

### Step 1: ตั้งค่า API Key

สร้างไฟล์ `.env` ใน `/backend`:

```
ANTHROPIC_API_KEY=your_key_here
```

> **Copy this prompt into Claude Code:**
> ```
> Add dotenv support to the backend. Install dotenv, add 
> require('dotenv').config() at the top of index.js, and 
> add .env to .gitignore. Don't commit the actual API key.
> ```
>
> **What this does:** Claude จะ setup dotenv และตรวจสอบว่า .env ถูก gitignore แล้ว
>
> **What to watch:** Claude จะเพิ่ม `.env` ใน `.gitignore` อัตโนมัติ — เพราะรู้ว่า API key ไม่ควร commit

---

### Step 2: สร้าง /api/ask Endpoint

> **Copy this prompt into Claude Code:**
> ```
> Create POST /api/ask in the backend that:
> - Accepts { question, chapterContent } in request body
> - Calls Claude API (claude-sonnet-4-6) with streaming
> - Uses prompt caching on chapterContent (it's the same per chapter)
> - System prompt: "You are a helpful assistant for a Claude Code 
>   learning playbook. Answer questions based on the chapter content 
>   provided. Be concise."
> - Streams the response back to the client using Server-Sent Events
> 
> Install @anthropic-ai/sdk first.
> ```
>
> **What this does:** สร้าง streaming endpoint ที่ใช้ Anthropic SDK พร้อม prompt caching
>
> **What to watch:** Claude จะเขียน Server-Sent Events boilerplate — สังเกต headers ที่ต้องตั้งสำหรับ SSE (`Content-Type: text/event-stream`)

---

### Step 3: สร้าง AskClaude Frontend Component

> **Copy this prompt into Claude Code:**
> ```
> Create an AskClaude.jsx component that:
> - Has a text input for the question
> - On submit, calls POST /api/ask with the question and 
>   current chapter content (pass as prop: chapterContent)
> - Displays the streamed response token by token as it arrives
> - Shows a loading state while waiting
> - Has a "Clear" button to reset
> 
> Add this component at the bottom of ChapterPage.jsx, 
> passing the current chapter markdown as chapterContent prop.
> ```
>
> **What this does:** สร้าง React component ที่ consume streaming API
>
> **What to watch:** Claude จะใช้ `fetch` กับ `ReadableStream` เพื่อ consume SSE — เทคนิคที่ไม่ trivial แต่ Claude จัดการได้

---

### Step 4: ทดสอบ Ask Claude

> **Copy this prompt into Claude Code:**
> ```
> Start both servers and test the Ask Claude feature:
> 1. Navigate to Chapter 01
> 2. Ask: "What is the core workflow in Claude Code?"
> 3. Verify the response streams in gradually
> 4. Ask: "What comes after brainstorming?"
> 
> If there are any errors, check the browser console and 
> backend logs, then fix them.
> ```
>
> **What this does:** ทดสอบ feature ครบ flow
>
> **What to watch:** Claude จะ check ทั้ง browser console และ server logs เพื่อ debug

---

## What You Built

หลังจาก chapter นี้:
- `AskClaude.jsx` — streaming chat widget ที่ aware ของ chapter content
- `/api/ask` — backend route พร้อม Anthropic SDK, streaming, และ prompt caching
- ความเข้าใจ: prompt caching ช่วยลด cost เมื่อส่ง context เดิมซ้ำๆ

---

## Next

→ [Chapter 05: Memory System](../05-memory-system/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/04-claude-api/README.md
git commit -m "feat: add chapter 04 claude api integration"
```

---

## Task 7: Chapter 05 — Memory System

**Files:**
- Create: `chapters/05-memory-system/README.md`

- [ ] **Step 1: Create chapter file**

```markdown
# Chapter 05: Memory System

## Overview

เรียนรู้วิธีให้ Claude จำ context ข้าม sessions — ผ่าน memory files และ MEMORY.md index

**เมื่อจบ chapter นี้คุณจะได้:**
- Memory system ที่จำว่าคุณเรียนถึง chapter ไหน
- Progress indicators ใน docs site

---

## Concepts

### Memory System ของ Claude Code

Claude Code มี memory system แบบ file-based:

```
.claude/memory/
├── MEMORY.md          ← index (Claude อ่านทุก session)
├── user_profile.md    ← ข้อมูลเกี่ยวกับ user
├── project_context.md ← context ของ project
└── learning_progress.md ← progress ที่เราจะสร้าง
```

**MEMORY.md** คือ index ที่ Claude load ทุก session — ถ้าต้องการให้ Claude จำอะไร ต้องอยู่ใน MEMORY.md หรือถูก reference จาก MEMORY.md

### ประเภทของ Memory

| ประเภท | เก็บอะไร |
|--------|---------|
| `user` | profile, preferences, ทักษะ |
| `project` | goals, decisions, context |
| `feedback` | สิ่งที่ทำแล้วดี/ไม่ดี |
| `reference` | links ไปยัง external resources |

---

## Steps

### Step 1: ดู Memory System ปัจจุบัน

> **Copy this prompt into Claude Code:**
> ```
> Show me the current state of your memory system for this project. 
> What do you remember about me and this project? 
> Where are the memory files stored?
> ```
>
> **What this does:** Claude จะ list memory files ที่มีอยู่ใน `.claude/memory/`
>
> **What to watch:** Memory ที่มีอยู่แล้วมาจาก sessions ก่อนหน้า — Claude สร้าง memory อัตโนมัติเมื่อเรียนรู้ข้อมูลสำคัญ

---

### Step 2: สร้าง Learning Progress Memory

> **Copy this prompt into Claude Code:**
> ```
> Create a memory file to track my learning progress through 
> this playbook. Save it as learning_progress.md in the memory 
> folder. Include:
> - Which chapters I've completed (mark chapter 00-04 as completed 
>   since we just finished them)
> - The date I started this playbook
> - Any notes about things I found interesting or want to revisit
> 
> Update MEMORY.md to include a pointer to this new file.
> ```
>
> **What this does:** Claude จะสร้าง memory file และ update MEMORY.md index
>
> **What to watch:** Claude จะ update MEMORY.md พร้อมกัน — ถ้า update แค่ memory file แต่ไม่ update MEMORY.md จะไม่ถูก load ใน next session

---

### Step 3: เพิ่ม Progress Indicators ใน Docs Site

> **Copy this prompt into Claude Code:**
> ```
> Add a GET /api/progress endpoint to the backend that reads 
> the learning_progress.md memory file and returns which 
> chapters are completed.
> 
> Then update the Sidebar component to show a checkmark (✓) 
> next to completed chapters based on this endpoint.
> ```
>
> **What this does:** เชื่อม memory system เข้ากับ UI ของ docs site
>
> **What to watch:** Claude จะต้องหา path ของ memory folder จาก project root — สังเกตว่า Claude handle relative paths อย่างไร

---

### Step 4: ทดสอบ Memory ข้าม Sessions

> **Copy this prompt into Claude Code:**
> ```
> I'm going to test if you remember things across sessions.
> 
> Please remember this: "I prefer concise explanations with 
> code examples over long prose descriptions."
> 
> Save this as a user preference in memory, then tell me 
> exactly where you saved it so I can verify next session.
> ```
>
> **What this does:** ทดสอบ memory persistence
>
> **What to watch:** Claude จะเลือก memory type ที่เหมาะ (user preference) และเขียนลงไฟล์ที่ถูกต้อง — ปิด Claude แล้วเปิดใหม่ ถามว่า "What do you remember about my preferences?" เพื่อ verify

---

## What You Built

หลังจาก chapter นี้:
- `learning_progress.md` — memory file ที่ track progress
- `/api/progress` — endpoint อ่าน progress จาก memory
- Progress checkmarks ใน sidebar
- เข้าใจ: memory ต้อง index ใน MEMORY.md ถึงจะ persist ข้าม sessions

---

## Next

→ [Chapter 06: Hooks & Settings](../06-hooks-settings/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/05-memory-system/README.md
git commit -m "feat: add chapter 05 memory system"
```

---

## Task 8: Chapter 06 — Hooks & Settings

**Files:**
- Create: `chapters/06-hooks-settings/README.md`

- [ ] **Step 1: Create chapter file**

```markdown
# Chapter 06: Hooks & Settings

## Overview

เรียนรู้วิธี automate behaviors ด้วย Hooks และ Settings — ทำให้ Claude Code ทำงานอัตโนมัติเมื่อเกิด events บางอย่าง

**เมื่อจบ chapter นี้คุณจะได้:**
- Auto-format เมื่อ save files
- Pre-commit checks อัตโนมัติ
- Docs site ที่ complete ทุก feature

---

## Concepts

### Hooks คืออะไร?

Hooks คือ shell commands ที่รันอัตโนมัติเมื่อเกิด events ใน Claude Code:

| Event | Hook | ตัวอย่างการใช้ |
|-------|------|--------------|
| `PostToolUse` | หลัง Claude ใช้ tool | format file หลัง edit |
| `PreToolUse` | ก่อน Claude ใช้ tool | validate ก่อน write |
| `Stop` | เมื่อ Claude หยุด | แสดง summary |
| `Notification` | เมื่อ Claude แจ้งเตือน | เล่นเสียง |

### settings.json

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "npx prettier --write \"$CLAUDE_TOOL_INPUT_FILE_PATH\""
          }
        ]
      }
    ]
  }
}
```

### Environment Variables ใน Hooks

| Variable | ค่า |
|----------|-----|
| `$CLAUDE_TOOL_INPUT_FILE_PATH` | path ของไฟล์ที่ถูก write/edit |
| `$CLAUDE_TOOL_NAME` | ชื่อ tool ที่ถูกเรียก |
| `$CLAUDE_PROJECT_DIR` | root directory ของ project |

---

## Steps

### Step 1: ดู Settings ปัจจุบัน

> **Copy this prompt into Claude Code:**
> ```
> Show me the current .claude/settings.json for this project. 
> What hooks and permissions are configured? 
> If the file doesn't exist, show me the default settings structure.
> ```
>
> **What this does:** Claude จะอ่านหรือสร้าง settings.json
>
> **What to watch:** settings.json แยกเป็น project-level (`.claude/settings.json`) และ user-level (`~/.claude/settings.json`) — project settings override user settings

---

### Step 2: ตั้ง Auto-Format Hook

> **Copy this prompt into Claude Code:**
> ```
> Add a PostToolUse hook to .claude/settings.json that:
> - Triggers after Write or Edit tool is used
> - Runs prettier on the modified file
> - Only applies to .js, .jsx, .ts, .tsx files (skip markdown)
> 
> First install prettier: npm install -D prettier in both 
> frontend and backend. Then configure the hook.
> ```
>
> **What this does:** Claude จะ install prettier และ configure hook ใน settings.json
>
> **What to watch:** หลังจากนี้ ทุกครั้งที่ Claude เขียนหรือแก้ไฟล์ .js/.jsx prettier จะรันอัตโนมัติ — ลองสั่งให้ Claude แก้ไฟล์ใดๆ และดู prettier run

---

### Step 3: ตั้ง Pre-Commit Hook

> **Copy this prompt into Claude Code:**
> ```
> Add a hook that runs before every git commit:
> - Check all staged .js and .jsx files for TODO comments
> - If any are found, print them with file name and line number
> - Don't block the commit, just warn
> 
> Add this as a PostToolUse hook that triggers on Bash tool 
> when the command contains "git commit".
> ```
>
> **What this does:** Claude จะเพิ่ม hook ที่ scan TODO comments ก่อน commit
>
> **What to watch:** Hook ทำงาน outside ของ Claude — เป็น shell command จริงๆ ที่ระบบรัน

---

### Step 4: ทดสอบ Hooks

> **Copy this prompt into Claude Code:**
> ```
> Test the hooks we just set up:
> 1. Edit any .jsx file and add some ugly formatting (extra spaces, 
>    no semicolons) — prettier should auto-fix it
> 2. Add a // TODO: test comment to a file, stage it, and try 
>    to commit — the pre-commit hook should warn about it
> 
> Show me the output of each hook running.
> ```
>
> **What this does:** ทดสอบทั้ง 2 hooks
>
> **What to watch:** Hook output จะปรากฏใน Claude Code terminal — เห็น automation ทำงานจริง

---

### Step 5: Celebrate — Docs Site Complete!

> **Copy this prompt into Claude Code:**
> ```
> We've completed all 6 chapters! Start both frontend and backend 
> servers. Give me a summary of everything we built:
> - All the features in the docs site
> - All the Claude Code skills we used
> - The URLs to access the completed site
> ```
>
> **What this does:** Claude จะ summarize project ทั้งหมดที่สร้างมา
>
> **What to watch:** นี่คือ full Claude Code workflow ตั้งแต่ต้นจนจบ — brainstorming, planning, multi-agent, API integration, memory, hooks

---

## What You Built

หลังจาก chapter นี้ — **Docs Site สมบูรณ์:**
- Auto-format hook ด้วย prettier
- Pre-commit TODO scanner
- `.claude/settings.json` ที่ configured ครบ

**และ Claude Code skills ที่ได้เรียนรู้ทั้งหมด:**
- Core workflow (brainstorming → plan → implement)
- Skills & slash commands
- Parallel agents
- Claude API + streaming + caching
- Memory system
- Hooks & settings

---

## ขั้นตอนถัดไป (หลังจบ Playbook)

- ลอง `/security-review` บน project ที่สร้าง
- ลอง `/ultrareview` เพื่อ review code quality
- สร้าง custom skill ด้วย `/skill-creator`
- Deploy site ไปยัง Vercel หรือ Railway
```

- [ ] **Step 2: Commit**

```bash
git add chapters/06-hooks-settings/README.md
git commit -m "feat: add chapter 06 hooks and settings"
```

---

## Task 9: Final Verification

**Files:**
- Modify: `README.md` (verify all links work)

- [ ] **Step 1: Verify all chapter links from main README**

Open `README.md` and confirm every chapter link in the table points to a file that exists:
- `chapters/00-getting-started/README.md` ✓
- `chapters/01-core-workflow/README.md` ✓
- `chapters/02-skills-superpowers/README.md` ✓
- `chapters/03-multi-agent/README.md` ✓
- `chapters/04-claude-api/README.md` ✓
- `chapters/05-memory-system/README.md` ✓
- `chapters/06-hooks-settings/README.md` ✓

- [ ] **Step 2: Verify each chapter has required sections**

For each chapter README, confirm presence of: Overview, Concepts, Steps, What You Built, Next (except chapter 06 which ends the playbook).

- [ ] **Step 3: Verify each Step block has all three parts**

For each Step in every chapter, confirm: prompt code block exists, "What this does" line exists, "What to watch" line exists.

- [ ] **Step 4: Final commit**

```bash
git add -A
git status  # verify no untracked files are missed
git commit -m "feat: complete claude code playbook all chapters"
```

- [ ] **Step 5: Verify git log**

```bash
git log --oneline
```

Expected: 9 commits from initial scaffold through all chapters.
