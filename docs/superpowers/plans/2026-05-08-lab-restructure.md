# Lab Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace 7 old chapter folders with 13 new ones matching the course one-to-one, with complete Thai-language README content drawn from the Topic file, no Superpowers references, and a progressive docs site build throughout.

**Architecture:** Delete all old `chapters/0x-*` folders. Create 13 new folders (`01-` through `13-`). Each README follows the standard format: Overview → Concepts → Steps (copyable prompts) → What You Built → Next. Root README updated to list all 13 chapters.

**Tech Stack:** Markdown (lab content), React + Vite + TypeScript (learner builds in ch05), Node.js/Express + TypeScript (learner builds in ch05), Context7 MCP (ch06), skill-creator (ch08), frontend-design plugin (ch09)

---

## File Map

| File | Action |
|------|--------|
| `README.md` | Modify — update chapter table to 13 chapters |
| `chapters/00-getting-started/` | Delete entire folder |
| `chapters/01-core-workflow/` | Delete entire folder |
| `chapters/02-skills-superpowers/` | Delete entire folder |
| `chapters/03-multi-agent/` | Delete entire folder |
| `chapters/04-claude-api/` | Delete entire folder |
| `chapters/05-memory-system/` | Delete entire folder |
| `chapters/06-hooks-settings/` | Delete entire folder |
| `chapters/01-what-is-claude-code/README.md` | Create |
| `chapters/02-installation-setup/README.md` | Create |
| `chapters/03-how-claude-code-works/README.md` | Create |
| `chapters/04-essential-features/README.md` | Create |
| `chapters/05-workflow/README.md` | Create |
| `chapters/06-mcps/README.md` | Create |
| `chapters/07-subagents/README.md` | Create |
| `chapters/08-skills/README.md` | Create |
| `chapters/09-plugins/README.md` | Create |
| `chapters/10-hooks/README.md` | Create |
| `chapters/11-output-styles/README.md` | Create |
| `chapters/12-insights/README.md` | Create |
| `chapters/13-worktrees/README.md` | Create |

---

## Task 0: Delete Old Chapters + Scaffold New Folders

**Files:**
- Delete: `chapters/00-getting-started/`, `chapters/01-core-workflow/`, `chapters/02-skills-superpowers/`, `chapters/03-multi-agent/`, `chapters/04-claude-api/`, `chapters/05-memory-system/`, `chapters/06-hooks-settings/`
- Create: 13 new chapter directories

- [ ] **Step 1: Delete old chapter folders**

```powershell
Remove-Item -Recurse -Force chapters\00-getting-started
Remove-Item -Recurse -Force chapters\01-core-workflow
Remove-Item -Recurse -Force chapters\02-skills-superpowers
Remove-Item -Recurse -Force chapters\03-multi-agent
Remove-Item -Recurse -Force chapters\04-claude-api
Remove-Item -Recurse -Force chapters\05-memory-system
Remove-Item -Recurse -Force chapters\06-hooks-settings
```

- [ ] **Step 2: Create new chapter directories**

```powershell
New-Item -ItemType Directory -Force -Path chapters\01-what-is-claude-code
New-Item -ItemType Directory -Force -Path chapters\02-installation-setup
New-Item -ItemType Directory -Force -Path chapters\03-how-claude-code-works
New-Item -ItemType Directory -Force -Path chapters\04-essential-features
New-Item -ItemType Directory -Force -Path chapters\05-workflow
New-Item -ItemType Directory -Force -Path chapters\06-mcps
New-Item -ItemType Directory -Force -Path chapters\07-subagents
New-Item -ItemType Directory -Force -Path chapters\08-skills
New-Item -ItemType Directory -Force -Path chapters\09-plugins
New-Item -ItemType Directory -Force -Path chapters\10-hooks
New-Item -ItemType Directory -Force -Path chapters\11-output-styles
New-Item -ItemType Directory -Force -Path chapters\12-insights
New-Item -ItemType Directory -Force -Path chapters\13-worktrees
```

- [ ] **Step 3: Verify structure**

```powershell
Get-ChildItem chapters
```

Expected: 13 directories named `01-` through `13-`, no old `0x-` folders.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "refactor: remove old chapters, scaffold 13 new chapter folders"
```

---

## Task 1: Update Root README

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Replace README.md content**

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
| 01 | [What is Claude Code?](chapters/01-what-is-claude-code/README.md) | CC คืออะไร ทำอะไรได้บ้าง | spec.md สำหรับ project ทั้งหมด |
| 02 | [Installation & Setup](chapters/02-installation-setup/README.md) | ติดตั้ง, CLI vs IDE, CLAUDE.md | CLAUDE.md + โครงสร้าง frontend/backend |
| 03 | [How Claude Code Works](chapters/03-how-claude-code-works/README.md) | Context window, limits, thinking, memories | หน้า "How CC Works" ใน docs site |
| 04 | [Essential Features](chapters/04-essential-features/README.md) | Models, modes, @ context, commands | Main layout + homepage |
| 05 | [Workflow](chapters/05-workflow/README.md) | plan → code → test → document | React app + Express server |
| 06 | [MCPs](chapters/06-mcps/README.md) | Model Context Protocol, วิธีติดตั้ง | เชื่อม Context7 MCP + References section |
| 07 | [Subagents](chapters/07-subagents/README.md) | Subagents คืออะไร, วิธีสร้างและใช้ | Search feature ด้วย parallel agents |
| 08 | [Skills](chapters/08-skills/README.md) | Skill anatomy, skill-creator | Changelog page จาก custom skill |
| 09 | [Plugins](chapters/09-plugins/README.md) | Plugins คืออะไร, marketplace | ปรับ UI ด้วย frontend-design plugin |
| 10 | [Hooks](chapters/10-hooks/README.md) | Events, matchers, settings.json | Auto-lint + format hook |
| 11 | [Output Styles](chapters/11-output-styles/README.md) | Output modes, custom styles | Custom style + regenerate docs |
| 12 | [/Insights](chapters/12-insights/README.md) | Usage report, /insights command | Project Stats page |
| 13 | [Worktrees](chapters/13-worktrees/README.md) | Isolated branches, parallel sessions | New feature via worktree + merge |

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
├── Topic              ← course notes อ้างอิง
├── chapters/          ← เนื้อหา playbook ทีละ chapter
├── docs/              ← spec และ plan ที่เกิดขึ้นระหว่างเรียน
├── frontend/          ← React app (สร้างใน chapter 05)
└── backend/           ← Node.js/Express (สร้างใน chapter 05)
```
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "feat: update root README for 13-chapter structure"
```

---

## Task 2: Chapter 01 — What is Claude Code?

**Files:**
- Create: `chapters/01-what-is-claude-code/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 01: What is Claude Code?

## Overview

ทำความรู้จักกับ Claude Code — AI agent ที่ทำงานใน terminal โดยตรง

**เมื่อจบ chapter นี้คุณจะได้:**
- เข้าใจความสามารถที่แท้จริงของ Claude Code
- `spec.md` เป็นเอกสาร project สำหรับ docs site ที่จะสร้างตลอด playbook นี้

---

## Concepts

### Claude Code คืออะไร?

**สั้นๆ:** เครื่องมือ AI coding แบบ agentic

**ยาวๆ:** AI agent ที่ทรงพลังและ customize ได้สูง ใช้ทำได้หลายอย่าง:

- **สร้าง code** — เขียน แก้ไข และ refactor code ได้
- **วางแผนและ brainstorm** — ตอบคำถาม สร้าง spec และ plan ได้
- **นำทาง codebase** — อ่านและเข้าใจโครงสร้างโปรเจคได้
- **ดึงข้อมูลจากอินเทอร์เน็ต** — ค้นหาและอ้างอิง docs ได้
- **รัน terminal commands** — สั่ง git, npm, test ได้เอง

ต่างจาก chatbot ทั่วไปตรงที่ Claude Code **กระทำได้จริง** — ไม่ได้แค่แนะนำ

---

## Steps

### Step 1: ทดสอบความสามารถของ Claude Code

> **Copy this prompt into Claude Code:**
> ```
> Introduce yourself. What are you exactly, and what can you do?
> Give me a short answer (1 sentence) and a detailed answer.
> List your actual capabilities — what actions can you take
> in this project folder right now?
> ```
>
> **What this does:** Claude จะอธิบายตัวเองและ list tools ที่มีทั้งหมด
>
> **What to watch:** สังเกตว่า Claude บอกความสามารถที่เป็น actions จริง (อ่านไฟล์, รัน commands, แก้ไขโค้ด) ไม่ใช่แค่ตอบคำถาม

---

### Step 2: สำรวจโครงสร้าง Project

> **Copy this prompt into Claude Code:**
> ```
> Read all the files and folders in this project directory.
> Give me a summary of what's here and what we'll be building
> together throughout this course.
> ```
>
> **What this does:** Claude จะใช้ Glob และ Read tools เพื่ออ่านโครงสร้างทั้งหมดก่อนตอบ
>
> **What to watch:** สังเกตว่า Claude อ่านไฟล์จริงก่อนตอบ ไม่ได้เดาจาก training data — ดู tool calls ที่ปรากฏ

---

### Step 3: สร้าง Project Spec

> **Copy this prompt into Claude Code:**
> ```
> Create a file called spec.md in the root of this project.
> It should describe:
> 1. What we're building: a documentation website about Claude Code
> 2. Tech stack: React + Vite + TypeScript frontend, Node.js/Express backend
> 3. Features the site will have: chapter list, content pages, search, Ask Claude widget
> 4. How it will be built: chapter by chapter, using Claude Code to build it
> ```
>
> **What this does:** Claude จะสร้าง spec.md เป็นเอกสารอ้างอิงตลอด playbook
>
> **What to watch:** Claude จะสร้างไฟล์จริงด้วย Write tool ไม่ใช่แค่แสดงเนื้อหาใน chat

---

## What You Built

หลังจาก chapter นี้:
- เข้าใจว่า Claude Code คือ AI agent ที่ลงมือทำได้จริง ไม่ใช่แค่ chatbot
- `spec.md` — เอกสารอ้างอิงสำหรับ project ทั้งหมด

---

## Next

→ [Chapter 02: Installation & Setup](../02-installation-setup/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/01-what-is-claude-code/README.md
git commit -m "feat: add chapter 01 what is claude code"
```

---

## Task 3: Chapter 02 — Installation & Setup

**Files:**
- Create: `chapters/02-installation-setup/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 02: Installation & Setup

## Overview

ติดตั้ง Claude Code และตั้งค่า project ให้พร้อมสร้างงานจริง

**เมื่อจบ chapter นี้คุณจะได้:**
- Claude Code ติดตั้งและทำงานได้
- `CLAUDE.md` ที่สมบูรณ์เป็น "memory" ของ project
- โครงสร้าง frontend และ backend พร้อม dependencies

---

## Concepts

### วิธีติดตั้ง Claude Code

1. สมัครบัญชีที่ [anthropic.com/claude-code](https://www.anthropic.com/claude-code)
2. ติดตั้งผ่าน command line:

```bash
npm install -g @anthropic-ai/claude-code
```

**Pete's Recommendation:** ใช้ CLI version — ให้อิสระมากที่สุดและ customize ได้เต็มที่

### วิธีเริ่มใช้งาน

```bash
cd your-project-folder
claude
```

### Claude Code ใช้งานได้หลายช่องทาง

| ช่องทาง | เหมาะกับ |
|---------|---------|
| CLI (แนะนำ) | ยืดหยุ่นที่สุด, customize ได้ |
| IDE Extension | ทำงานใน VS Code / JetBrains |
| Web (claude.ai/code) | ไม่ต้องติดตั้ง |
| Desktop App | Mac/Windows |

### CLAUDE.md คืออะไร?

ไฟล์ที่ Claude อ่านทุกครั้งที่เริ่ม session ใหม่ — เป็น "permanent memory" ของ project เก็บข้อมูลเกี่ยวกับโปรเจค tech stack และ conventions ที่ใช้

---

## Steps

### Step 1: สร้าง CLAUDE.md ด้วย /init

เปิด terminal ใน folder `lab_claude_2` แล้วรัน:

```bash
claude
```

จากนั้นพิมพ์:

```
/init
```

> **What this does:** Claude จะสร้าง CLAUDE.md อัตโนมัติโดยอ่านโครงสร้าง project ก่อน
>
> **What to watch:** Claude จะ scan ไฟล์ทั้งหมดก่อนเขียน CLAUDE.md — สังเกตว่ามันหาข้อมูลอะไรบ้างก่อนสร้างไฟล์

---

### Step 2: ปรับปรุง CLAUDE.md ให้สมบูรณ์

> **Copy this prompt into Claude Code:**
> ```
> Update CLAUDE.md to include:
> 1. Project: Claude Code learning playbook — we're building a docs site about Claude Code
> 2. Tech stack: React + Vite + TypeScript (frontend), Node.js/Express + TypeScript (backend)
> 3. Run commands:
>    - Frontend: cd frontend && npm run dev (port 5173)
>    - Backend: cd backend && node src/index.js (port 3001)
> 4. Conventions: Thai language for UI text, English for code and comments
> ```
>
> **What this does:** Claude จะแก้ไข CLAUDE.md ให้ครบถ้วน
>
> **What to watch:** Claude จะอ่าน CLAUDE.md ที่มีอยู่ก่อน แล้วแก้ไขเฉพาะส่วนที่จำเป็น ไม่ rewrite ทั้งไฟล์

---

### Step 3: ตั้งค่า Frontend Project

> **Copy this prompt into Claude Code:**
> ```
> Set up the frontend project in the /frontend folder:
> 1. Initialize a React + Vite + TypeScript project
> 2. Install react-router-dom for routing
> 3. Create a basic App.tsx that shows "Claude Code Playbook" as a heading
> 4. Make sure npm run dev starts without errors
> ```
>
> **What this does:** Claude จะสร้างและตั้งค่า React project ทั้งหมด
>
> **What to watch:** Claude จะรัน npm commands จริงและ verify ว่า install ได้ก่อนบอกว่าเสร็จ

---

### Step 4: ตั้งค่า Backend Project

> **Copy this prompt into Claude Code:**
> ```
> Set up the backend project in the /backend folder:
> 1. Initialize a Node.js + TypeScript project
> 2. Install express, @types/express, and ts-node
> 3. Create src/index.ts with Express server on port 3001
> 4. Add GET /health that returns { status: "ok" }
> 5. Verify the server starts without errors
> ```
>
> **What this does:** Claude จะสร้าง Express server พร้อม TypeScript
>
> **What to watch:** Claude จะ verify ว่า server รันได้จริงก่อนบอกว่าเสร็จ

---

## What You Built

หลังจาก chapter นี้:
- `CLAUDE.md` สมบูรณ์ — Claude จะจำ context นี้ทุก session
- `frontend/` — React + Vite + TypeScript พร้อมใช้งาน
- `backend/` — Express server รันบน port 3001

---

## Next

→ [Chapter 03: How Claude Code Works](../03-how-claude-code-works/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/02-installation-setup/README.md
git commit -m "feat: add chapter 02 installation and setup"
```

---

## Task 4: Chapter 03 — How Claude Code Works

**Files:**
- Create: `chapters/03-how-claude-code-works/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 03: How Claude Code Works

## Overview

เข้าใจกลไกเบื้องหลัง Claude Code — context window, limits, thinking, และ memory

**อย่าข้าม chapter นี้** — เข้าใจสิ่งเหล่านี้จะช่วยให้ใช้ CC ได้มีประสิทธิภาพมากขึ้น

**เมื่อจบ chapter นี้คุณจะได้:**
- เข้าใจว่าทำไม Claude ถึงทำบางอย่างที่ดูแปลก
- หน้า "How CC Works" ใน docs site

---

## Concepts

### Context Window

Claude มองเห็นได้แค่สิ่งที่อยู่ใน context window ปัจจุบัน — เหมือนหน้าต่างที่เลื่อนไปได้ ถ้า conversation ยาวเกิน Claude จะลืมส่วนต้น

ตรวจสอบด้วย:
```
/context
```

### Limits

Claude Code มี usage limits ดูและแก้ไขได้ด้วย:
```
/config
```

อ่านเพิ่มเติม: https://support.claude.com/en/articles/9797557-usage-limit-best-practices

### Thinking

Claude สามารถ "คิด" ก่อนตอบได้ในบางโหมด — เห็นเป็น `<thinking>` ใน output แสดงว่า Claude กำลัง reason ผ่านปัญหาก่อนตอบ

### User vs Project Level

Claude Code มี 2 ระดับ settings:

| ระดับ | ที่อยู่ | ใช้กับ |
|-------|--------|--------|
| User | `~/.claude/` | ทุก project ของคุณ |
| Project | `.claude/` ใน project folder | เฉพาะ project นี้ |

Project level override User level เสมอ

### Memories

Claude จำข้อมูลข้าม sessions ด้วย memory files ใน `.claude/memory/` — จะเรียนรายละเอียดใน chapter 05

---

## Steps

### Step 1: ตรวจสอบ Context Window

> **Copy this prompt into Claude Code:**
> ```
> Run /context and explain what I'm seeing. How full is the
> context window right now? What's taking up the most space?
> What happens when it gets full?
> ```
>
> **What this does:** Claude จะรัน /context และอธิบาย output
>
> **What to watch:** สังเกตว่า system prompt, tools, และ messages แต่ละอย่างใช้ token เท่าไร

---

### Step 2: ดู Limits และ Config

> **Copy this prompt into Claude Code:**
> ```
> Show me the current /config settings. What limits are set?
> What can I customize here?
> ```
>
> **What this does:** Claude จะแสดง config settings ทั้งหมด
>
> **What to watch:** สังเกต settings ที่ affect behavior — model, thinking, limits

---

### Step 3: ทดสอบ Thinking Mode

> **Copy this prompt into Claude Code:**
> ```
> I want to see you "think" before answering. Here's a tricky
> question: In this project, if I wanted to add dark mode to
> the docs site, what would be the most maintainable approach?
> Think through the options before answering.
> ```
>
> **What this does:** กระตุ้นให้ Claude ใช้ extended thinking
>
> **What to watch:** ดู thinking process ที่ปรากฏก่อน response — Claude weighs options ก่อนตัดสินใจ

---

### Step 4: สร้างหน้า "How CC Works" ให้ Docs Site

> **Copy this prompt into Claude Code:**
> ```
> Create a file at frontend/src/pages/HowItWorks.tsx that displays
> an explanation of how Claude Code works. Include sections for:
> - Context Window (what it is, why it matters)
> - Limits (link to /config)
> - User vs Project level settings
> - Memory system overview
>
> Use the content from chapters/03-how-claude-code-works/README.md
> as the source. Style it consistently with the existing homepage.
> Also add a route /how-it-works in App.tsx.
> ```
>
> **What this does:** Claude จะสร้าง React page และ route ใหม่
>
> **What to watch:** Claude จะอ่านทั้ง chapter README และ App.tsx ที่มีอยู่ก่อน เพื่อให้ style สอดคล้องกัน

---

## What You Built

หลังจาก chapter นี้:
- เข้าใจ context window, limits, thinking, user/project level, memories
- `HowItWorks.tsx` — หน้าใหม่ใน docs site
- Route `/how-it-works` ใน React app

---

## Next

→ [Chapter 04: Essential Features](../04-essential-features/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/03-how-claude-code-works/README.md
git commit -m "feat: add chapter 03 how claude code works"
```

---

## Task 5: Chapter 04 — Essential Features

**Files:**
- Create: `chapters/04-essential-features/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 04: Essential Features

## Overview

เรียนรู้ features สำคัญที่ใช้บ่อยที่สุดของ Claude Code

**เมื่อจบ chapter นี้คุณจะได้:**
- ใช้ features ทุกตัวใน chapter นี้ได้คล่อง
- Main layout และ homepage ที่สมบูรณ์ใน docs site

---

## Concepts

### Models

เปลี่ยน model ได้ใน session ปัจจุบัน — Subagents สามารถใช้ model ที่ต่างกันได้

### Modes (Shift-Tab)

กด `Shift+Tab` เพื่อสลับโหมด:

| โหมด | เหมาะกับ |
|------|---------|
| Normal | งานทั่วไป |
| Plan | สำหรับ beginners หรือ feature ใหม่ใหญ่ๆ — Claude วางแผนก่อน implement |
| Auto-accept | Claude ทำงานต่อเนื่องโดยไม่รอ confirm |

### Adding Context

- **`@` to tag files** — พิมพ์ `@` แล้ว filename เพื่อแนบไฟล์เข้า context
- **Images** — drag-and-drop หรือ paste ด้วย `Ctrl+V`
- **`/compact`** — ย่อ conversation ให้สั้นลงโดยไม่เสีย context สำคัญ

### Keyboard Shortcuts สำคัญ

| Shortcut | ทำอะไร |
|----------|---------|
| `Esc Esc` | ยกเลิก response และล้าง message ที่กำลังพิมพ์ |
| `Ctrl+L` | ล้าง message ที่กำลังพิมพ์ |
| `Shift+Tab` | สลับโหมด |

### Commands อื่นๆ ที่มีประโยชน์

| Command | ทำอะไร |
|---------|---------|
| `/copy` | copy response ล่าสุดไปยัง clipboard |
| `/export` | export chat ทั้งหมดเป็นไฟล์ |
| `/help` | ดู help dialog |
| `/ide` | ตรวจสอบ IDE extension |
| `/keybindings` | ดูและแก้ keyboard shortcuts |
| `/permissions` | จัดการ tools ที่ CC ใช้ได้ |
| `/rename` | เปลี่ยนชื่อ conversation |
| `/resume` | เปิด conversation เก่า |
| `/security-review` | วิเคราะห์ pending changes |
| `/theme` | เปลี่ยน light/dark mode |
| `/vim` | toggle vim editing mode |

### .claude Folder

```
.claude/
├── settings.json     ← project-level settings
├── settings.local.json ← local overrides (gitignore this)
├── agents/           ← custom subagents
├── memory/           ← memory files
└── output-styles/    ← custom output styles
```

---

## Steps

### Step 1: ลอง Planning Mode

กด `Shift+Tab` จนเห็น "Plan" mode แล้วพิมพ์:

> **Copy this prompt into Claude Code:**
> ```
> I want to build the main layout for the docs site. It should have:
> - A fixed sidebar on the left showing chapter links
> - A main content area on the right
> - A header with the site title and a search bar
>
> Plan this out before building anything.
> ```
>
> **What this does:** ใน Plan mode Claude จะวางแผนก่อน implement
>
> **What to watch:** สังเกตว่า Claude แสดง plan ก่อนและรอ confirm ก่อนทำ — ต่างจาก normal mode

---

### Step 2: ใช้ @ เพื่อ Tag Files

> **Copy this prompt into Claude Code:**
> ```
> @frontend/src/App.tsx @frontend/src/pages/HowItWorks.tsx
>
> Looking at these files, what's the current state of the frontend?
> What needs to be added to make the main layout work?
> ```
>
> **What this does:** แนบไฟล์เข้า context โดยตรง — Claude เห็นเนื้อหาจริงของไฟล์
>
> **What to watch:** ดูว่า Claude reference เนื้อหาจาก files ที่ tag ได้แม่นยำ

---

### Step 3: สร้าง Main Layout

> **Copy this prompt into Claude Code:**
> ```
> Build the main layout for the docs site:
> 1. Create Layout.tsx component with: fixed sidebar (left),
>    main content area (right), header with title + search placeholder
> 2. Create Sidebar.tsx that fetches GET /api/chapters and renders links
> 3. Update App.tsx to wrap all routes in Layout
> 4. Add basic CSS — no framework, just clean minimal styles
> ```
>
> **What this does:** Claude จะสร้าง layout components และ integrate เข้ากับ routing
>
> **What to watch:** Claude จะอ่าน App.tsx ก่อน แล้วแก้ไขเฉพาะส่วนที่จำเป็น

---

### Step 4: สร้าง Homepage

> **Copy this prompt into Claude Code:**
> ```
> Update the HomePage component to:
> - Show "Claude Code Playbook" as the main title
> - Fetch and display all 13 chapters as cards from GET /api/chapters
> - Each card shows: chapter number, title, and what you'll learn
> - Clicking a card navigates to /chapters/:slug
>
> Also add GET /api/chapters to the backend if it doesn't exist yet.
> It should read the chapters/ folder and return chapter metadata.
> ```
>
> **What this does:** สร้าง homepage ที่แสดง chapters ทั้งหมด
>
> **What to watch:** Claude จะ coordinate frontend และ backend ใน response เดียว

---

### Step 5: ทดสอบด้วย /compact

เมื่อ conversation ยาวมาก ให้รัน:

```
/compact
```

> **What this does:** ย่อ conversation history โดยไม่เสีย context สำคัญ
>
> **What to watch:** หลัง /compact Claude ยังจำ project context ได้ — เพราะ CLAUDE.md ถูกโหลดใหม่อัตโนมัติ

---

## What You Built

หลังจาก chapter นี้:
- `Layout.tsx` — main layout พร้อม sidebar + header
- `Sidebar.tsx` — chapter navigation
- `HomePage.tsx` — แสดง chapter cards
- ทักษะ: @ tagging, planning mode, /compact, keyboard shortcuts

---

## Next

→ [Chapter 05: Workflow](../05-workflow/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/04-essential-features/README.md
git commit -m "feat: add chapter 04 essential features"
```

---

## Task 6: Chapter 05 — Workflow

**Files:**
- Create: `chapters/05-workflow/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 05: A Foolproof Claude Code Workflow

## Overview

เรียนรู้ workflow ที่ใช้ได้กับทุก feature: **plan → code → test → document**

**เมื่อจบ chapter นี้คุณจะได้:**
- ประสบการณ์ใช้ workflow นี้จนคล่อง
- Chapter content pages ที่ render markdown ได้ใน docs site

---

## Concepts

### The Workflow

```
1. PLAN    — อธิบายสิ่งที่ต้องการ ให้ Claude วางแผนก่อน
2. CODE    — implement ตาม plan
3. TEST    — verify ว่าทำงานได้จริง
4. DOCUMENT — update docs และ CLAUDE.md
```

**ทำซ้ำ** สำหรับทุก feature ไม่ว่าจะเล็กหรือใหญ่

### ทำไมต้อง Plan ก่อน?

- ลด hallucination — Claude มี context ชัดเจนก่อน code
- ลด back-and-forth — จับปัญหา requirements ก่อน implement
- Code ที่ได้ดีกว่า — Claude รู้ว่ากำลังสร้างอะไรและทำไม

### Planning Mode vs Inline Planning

- **Planning Mode (Shift+Tab):** Claude หยุดและรอ approve ก่อนทำแต่ละขั้น
- **Inline Planning:** บอก Claude ว่า "plan first, then implement" ใน prompt

---

## Steps

### Step 1: PLAN — วางแผน Chapter Content Pages

> **Copy this prompt into Claude Code:**
> ```
> Plan (don't implement yet) how to add chapter content pages to the docs site:
> - A ChapterPage that reads :slug from URL params
> - Fetches markdown from GET /api/chapters/:slug/content
> - Renders it as HTML (use marked.js)
> - Backend route that reads the README.md from /chapters/:slug/
>
> What files will you create or modify? What are the risks?
> ```
>
> **What this does:** Claude วางแผนและระบุ risks ก่อนเขียน code แม้แต่บรรทัดเดียว
>
> **What to watch:** Plan ที่ดีจะระบุ files ที่แตะ, dependencies, และ edge cases — ไม่ใช่แค่ "I will create X"

---

### Step 2: CODE — Implement ตาม Plan

> **Copy this prompt into Claude Code:**
> ```
> Now implement the plan:
> 1. Install marked: npm install marked @types/marked in frontend
> 2. Create ChapterPage.tsx that fetches and renders markdown
> 3. Add the route /chapters/:slug in App.tsx
> 4. Add GET /api/chapters/:slug/content to the backend
>    (reads chapters/:slug/README.md, returns { content: string })
> ```
>
> **What this does:** Claude implement ตาม plan ทีละขั้น
>
> **What to watch:** Claude อ่านไฟล์ที่มีอยู่ก่อนแก้ไข — ไม่ rewrite โดยไม่ดูก่อน

---

### Step 3: TEST — Verify ทุกอย่างทำงาน

> **Copy this prompt into Claude Code:**
> ```
> Start both servers and test the chapter pages:
> 1. Navigate to /chapters/01-what-is-claude-code — should render the README
> 2. Navigate to /chapters/05-workflow — should render this chapter's README
> 3. Check that markdown formatting (headings, code blocks, tables) renders correctly
>
> Fix any issues you find.
> ```
>
> **What this does:** Claude รัน servers และ verify behavior จริง
>
> **What to watch:** Claude จะ debug อย่างเป็นระบบ — อ่าน error → ระบุ root cause → แก้ไข

---

### Step 4: DOCUMENT — Update CLAUDE.md

> **Copy this prompt into Claude Code:**
> ```
> Update CLAUDE.md to document the new chapter content feature:
> - The /api/chapters/:slug/content endpoint
> - How markdown files in /chapters/ map to site URLs
> - Any gotchas discovered during implementation
> ```
>
> **What this does:** Update project memory ให้ตรงกับ current state
>
> **What to watch:** CLAUDE.md คือ living document — ควร update ทุกครั้งที่ project เปลี่ยน

---

## What You Built

หลังจาก chapter นี้:
- `ChapterPage.tsx` — renders markdown content จาก backend
- `/api/chapters/:slug/content` — endpoint ส่ง chapter markdown
- Workflow: plan → code → test → document ที่ใช้ได้กับทุก feature

---

## Next

→ [Chapter 06: MCPs](../06-mcps/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/05-workflow/README.md
git commit -m "feat: add chapter 05 workflow"
```

---

## Task 7: Chapter 06 — MCPs

**Files:**
- Create: `chapters/06-mcps/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 06: MCPs (Model Context Protocol)

## Overview

เรียนรู้วิธีเชื่อม Claude Code กับเครื่องมือภายนอกผ่าน MCPs

**เมื่อจบ chapter นี้คุณจะได้:**
- Context7 MCP เชื่อมต่อกับ Claude Code
- ส่วน "References" ใน docs site ที่ดึงข้อมูลจาก official CC docs

---

## Concepts

### MCP คืออะไร?

**Model Context Protocol** — มาตรฐานการเชื่อม integrations เข้ากับ Claude Code ทำให้ CC interact กับ services ภายนอกได้

### วิธีติดตั้ง MCP

**ขั้นที่ 1 — เลือก Scope:**
ติดตั้งได้ 2 ระดับ:
- **User level:** ใช้ได้ทุก project `~/.claude/`
- **Project level:** เฉพาะ project นี้ `.claude/`

**ขั้นที่ 2 — รัน Command:**
90% ของ MCPs จะให้ command ตรงๆ:

```bash
claude mcp add <server-name> --transport <method> <server-url-or-command>
```

**Transport methods:**
| Method | เหมาะกับ |
|--------|---------|
| `http` | Remote MCP servers |
| `sse` | Server-Sent Events |
| `local` | Local executable |

**ขั้นที่ 3 — Additional Setup:**
บาง MCP ต้องการ API key หรือ config เพิ่มเติม

**ขั้นที่ 4 — ทดสอบ:**
```
/mcp
```

### MCP vs Plugins

MCPs ที่อยู่ใน Plugins marketplace จะ manage ผ่าน `/plugins` ไม่ใช่ `/mcp`

---

## Steps

### Step 1: ดู MCPs ที่มีอยู่

```
/mcp
```

> **What this does:** แสดง MCPs ที่ install อยู่ทั้งหมด พร้อม status
>
> **What to watch:** สังเกต scope (user vs project) ของแต่ละ MCP

---

### Step 2: ติดตั้ง Context7 MCP

> **Copy this prompt into Claude Code:**
> ```
> Help me install the Context7 MCP at the project level.
> Context7 provides up-to-date documentation for libraries.
> Find the correct installation command and run it.
> After installing, verify it shows up in /mcp.
> ```
>
> **What this does:** Claude จะหาและรัน install command สำหรับ Context7
>
> **What to watch:** Claude จะรัน `claude mcp add` command จริง แล้ว verify ด้วย /mcp

---

### Step 3: ใช้ Context7 ดึง Claude Code Docs

> **Copy this prompt into Claude Code:**
> ```
> Use Context7 to fetch the official Claude Code documentation
> about hooks. What hooks are available and how do they work?
> ```
>
> **What this does:** Claude ใช้ Context7 MCP ดึงข้อมูล real-time จาก official docs
>
> **What to watch:** สังเกตว่า Claude ระบุว่า "using Context7" ก่อนตอบ — ข้อมูลมาจาก docs จริง ไม่ใช่ training data

---

### Step 4: เพิ่ม References Section ใน Docs Site

> **Copy this prompt into Claude Code:**
> ```
> Use Context7 to fetch a summary of Claude Code's main features.
> Then create a References page in the docs site:
> - Create frontend/src/pages/References.tsx
> - Display links to official CC documentation sections
> - Add route /references in App.tsx
> - Add "References" link in Sidebar.tsx
> ```
>
> **What this does:** ใช้ข้อมูลจาก MCP สร้าง page จริงในไซต์
>
> **What to watch:** Claude combine ข้อมูลจาก MCP กับ context ของ project เพื่อสร้าง content ที่ relevant

---

## What You Built

หลังจาก chapter นี้:
- Context7 MCP เชื่อมต่อกับ project
- `References.tsx` — หน้า references ที่ link ไปยัง official docs
- Route `/references` และ sidebar link

---

## Next

→ [Chapter 07: Subagents](../07-subagents/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/06-mcps/README.md
git commit -m "feat: add chapter 06 mcps"
```

---

## Task 8: Chapter 07 — Subagents

**Files:**
- Create: `chapters/07-subagents/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 07: Subagents

## Overview

เรียนรู้วิธีสร้างและใช้ Subagents — specialized agents ที่ทำงานแทน Claude หลักได้

**เมื่อจบ chapter นี้คุณจะได้:**
- Search feature ที่สร้างด้วย parallel subagents
- Custom subagent สำหรับ project

---

## Concepts

### Subagents คืออะไร?

Specialized one-off agents ที่ Claude หลักสามารถ "เรียกใช้" ได้ตามต้องการ

**ทำไมถึงมีประโยชน์:**
- **Context window แยก** — ไม่กินพื้นที่ context ของ Claude หลัก
- **Model ต่างกันได้** — เช่น ใช้ Haiku สำหรับ simple tasks ประหยัดกว่า
- **Permissions แยก** — จำกัดได้ว่า subagent ทำอะไรได้บ้าง
- **Skills & hooks แยก** — มี workflow ของตัวเอง

### Subagents Default ที่มีอยู่แล้ว

ดูด้วย:
```
/agents
```

Claude Code มี default subagents ติดตั้งมาแล้วบางตัว

### วิธีใช้ Subagents

- **บอก Claude ตรงๆ:** "Use a subagent to do X"
- **เลือกด้วย @:** พิมพ์ `@agent-name` เพื่อเลือก subagent เฉพาะ

### วิธีสร้าง Subagent

1. **ผ่าน CC interface:** `/agents` → Create
2. **สร้างไฟล์เอง:** `.claude/agents/my-agent.md`
3. **ปรับแต่งต่อเนื่อง:** แก้ไข markdown file ตาม feedback

### ตัวอย่าง Subagent Markdown

```markdown
---
name: search-specialist
description: Builds and maintains search functionality
model: claude-haiku-4-5-20251001
---

You are a search specialist. You build efficient search features
using simple string matching. Always return results in the format:
{ chapterId, chapterTitle, excerpt, matchLine }
```

---

## Steps

### Step 1: สำรวจ /agents

```
/agents
```

> **What this does:** แสดง subagents ที่มีอยู่ทั้งหมด
>
> **What to watch:** สังเกต default agents ที่ Claude Code ติดตั้งมาให้ — แต่ละตัวมี specialization อะไร

---

### Step 2: สร้าง Search Specialist Subagent

> **Copy this prompt into Claude Code:**
> ```
> Create a subagent called "search-specialist" in .claude/agents/.
> It should:
> - Specialize in building search functionality
> - Use claude-haiku-4-5-20251001 model (cheaper for simple tasks)
> - Know that search results should be: { chapterId, chapterTitle, excerpt, matchLine }
> - Have read-only access (Read, Glob, Grep tools only — no Write or Bash)
> ```
>
> **What this does:** Claude จะสร้าง `.claude/agents/search-specialist.md`
>
> **What to watch:** สังเกต frontmatter ที่ Claude สร้าง — model, permissions, description

---

### Step 3: Dispatch Parallel Subagents สำหรับ Search Feature

> **Copy this prompt into Claude Code:**
> ```
> Use parallel subagents to build the search feature:
>
> Dispatch two subagents simultaneously:
>
> Subagent 1 (use search-specialist): Build SearchBar.tsx component that:
> - Text input calling GET /api/search?q= on change (debounced 300ms)
> - Shows results as dropdown with chapterTitle and excerpt
> - Clicking a result navigates to that chapter
> - Add it to the header in Layout.tsx
>
> Subagent 2: Build GET /api/search in the backend that:
> - Takes query param q
> - Scans all README.md files in /chapters/ for the query (case-insensitive)
> - Returns up to 10 results: { chapterId, chapterTitle, excerpt, matchLine }
>
> Use the interface: GET /api/search?q=<string> → array of results
> ```
>
> **What this does:** Claude dispatch 2 subagents ทำงาน parallel
>
> **What to watch:** สังเกต output ของ agents ทั้งสองที่มา interleave กัน — Claude หลัก track ทั้งคู่

---

### Step 4: ทดสอบ Search

> **Copy this prompt into Claude Code:**
> ```
> Start both servers and test search:
> 1. Search "context window" — should return results from chapter 03
> 2. Search "install" — should return results from chapters 02 and 06
> 3. Search "zzznoresults" — should show empty state gracefully
>
> Fix any issues found.
> ```
>
> **What this does:** ทดสอบ search ครบ edge cases
>
> **What to watch:** Claude จะ coordinate fix ระหว่าง 2 codebases ถ้ามี integration issue

---

## What You Built

หลังจาก chapter นี้:
- `.claude/agents/search-specialist.md` — custom subagent
- `SearchBar.tsx` — search input พร้อม dropdown results
- `GET /api/search` — backend route ที่ scan markdown files

---

## Next

→ [Chapter 08: Skills](../08-skills/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/07-subagents/README.md
git commit -m "feat: add chapter 07 subagents"
```

---

## Task 9: Chapter 08 — Skills

**Files:**
- Create: `chapters/08-skills/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 08: Skills

## Overview

เรียนรู้ว่า Skills คืออะไร และสร้าง custom skill ด้วย skill-creator

**เมื่อจบ chapter นี้คุณจะได้:**
- เข้าใจ anatomy ของ skill
- Custom `changelog` skill สำหรับ project นี้
- หน้า Changelog ใน docs site

---

## Concepts

### Skills คืออะไร?

Skills คือ "training document" ที่สอน Claude วิธีทำงานแบบเฉพาะเจาะจง

> "Skills are modular, self-contained packages that extend Claude's capabilities by providing specialized knowledge, workflows, and tools. Think of them as 'onboarding guides' for specific domains or tasks."

**2 ประเภทของ Skills:**

| ประเภท | ทำอะไร |
|--------|--------|
| Reference | ความรู้และ preferences ที่ Claude จะไม่รู้เองได้ |
| Task | step-by-step instructions สำหรับงานเฉพาะ |

### Anatomy ของ Skill

```
.claude/skills/my-skill/
├── SKILL.md          ← required — เนื้อหาหลักของ skill
├── examples.md       ← optional — ตัวอย่างการใช้
└── scripts/
    └── helper.py     ← optional — scripts ช่วยเสริม
```

**Frontmatter ใน SKILL.md:**

```yaml
---
name: my-skill
description: อธิบายว่า skill นี้ทำอะไร — CC ใช้ตัดสินใจว่าจะ invoke เมื่อไร
allowed-tools: Read, Write, Bash
model: claude-sonnet-4-6
---
```

### วิธี Invoke Skills

- **อัตโนมัติ** — CC อาจ invoke เมื่อ description match กับ task
- **ผ่าน prompt** — "Use the changelog skill"
- **Slash command** — `/my-skill`

### Skill-Creator

Anthropic มี skill สำเร็จรูปสำหรับสร้าง skills:
[github.com/anthropics/skills/tree/main/skills/skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator)

---

## Steps

### Step 1: สำรวจ Skills ที่มีอยู่

> **Copy this prompt into Claude Code:**
> ```
> List all the skills you have available. For each skill, tell me:
> - What it does
> - How to invoke it
> - What type it is (reference or task)
> ```
>
> **What this does:** Claude จะ list skills ทั้งหมดที่ install อยู่
>
> **What to watch:** Skills เป็น markdown files ที่ Claude อ่านตอนถูกเรียก — ไม่ใช่ hardcoded behavior

---

### Step 2: ดู Anatomy ของ Skill จริง

> **Copy this prompt into Claude Code:**
> ```
> Show me the actual file contents of one of the skills you have.
> I want to see what a SKILL.md looks like — frontmatter and content.
> ```
>
> **What this does:** Claude จะอ่านและแสดง SKILL.md จริงๆ
>
> **What to watch:** สังเกต frontmatter fields — name, description, allowed-tools กำหนด behavior ของ skill

---

### Step 3: สร้าง Changelog Skill ด้วย Skill-Creator

> **Copy this prompt into Claude Code:**
> ```
> I want to create a "changelog" skill for this project.
> The skill should:
> - Read git log to find recent commits
> - Format them into a clean changelog in markdown
> - Save the changelog to CHANGELOG.md in the project root
> - Be invocable with /changelog
>
> Use your skill-creator capability to build this skill properly,
> with correct SKILL.md frontmatter and clear instructions.
> Save it to .claude/skills/changelog/SKILL.md
> ```
>
> **What this does:** Claude ใช้ skill-creator knowledge สร้าง custom skill
>
> **What to watch:** สังเกต SKILL.md ที่สร้างขึ้น — โดยเฉพาะ description ที่ต้องชัดพอให้ CC รู้ว่าจะ invoke เมื่อไร

---

### Step 4: รัน Changelog Skill

> **Copy this prompt into Claude Code:**
> ```
> /changelog
> ```
>
> **What this does:** เรียก changelog skill ที่เพิ่งสร้าง
>
> **What to watch:** Claude จะรัน git log จริง แล้วสร้าง CHANGELOG.md — เห็น skill ทำงานเป็น task จริงๆ

---

### Step 5: เพิ่มหน้า Changelog ใน Docs Site

> **Copy this prompt into Claude Code:**
> ```
> Create a Changelog page in the docs site:
> - frontend/src/pages/Changelog.tsx
> - Fetches GET /api/changelog from backend
> - Backend reads CHANGELOG.md and returns its content
> - Renders content as markdown (same as ChapterPage)
> - Add route /changelog and sidebar link
> ```
>
> **What this does:** เพิ่ม Changelog ที่สร้างจาก skill เข้าไปในไซต์
>
> **What to watch:** Claude จะ reuse pattern จาก ChapterPage — เห็น DRY principle ใน action

---

## What You Built

หลังจาก chapter นี้:
- `.claude/skills/changelog/SKILL.md` — custom skill
- `CHANGELOG.md` — generated จาก skill
- `Changelog.tsx` — หน้า changelog ในไซต์

---

## Next

→ [Chapter 09: Plugins](../09-plugins/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/08-skills/README.md
git commit -m "feat: add chapter 08 skills"
```

---

## Task 10: Chapter 09 — Plugins

**Files:**
- Create: `chapters/09-plugins/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 09: Plugins

## Overview

เรียนรู้ว่า Plugins คืออะไร และใช้ plugin จาก marketplace ปรับปรุงไซต์

**เมื่อจบ chapter นี้คุณจะได้:**
- เข้าใจความแตกต่างระหว่าง plugins กับ skills/MCPs
- Design ที่ดีขึ้นของ docs site ด้วย frontend-design plugin

---

## Concepts

### Plugins คืออะไร?

Plugins คือ bundle ของ skills, hooks, และ agents รวมกัน — เผยแพร่และ share ได้ผ่าน marketplace

```
plugin/
├── skills/       ← skills ที่ plugin นี้มี
├── hooks/
│   └── hooks.json ← hooks config (ต่างจาก settings.json)
└── agents/       ← subagents ที่ plugin นี้มี
```

### Plugin vs Skills (standalone)

| | Plugins | Skills (standalone) |
|-|---------|-------------------|
| เหมาะกับ | share กับคนอื่น, ใช้ข้าม projects | ใช้เองใน project เดียว |
| Install | `/plugins` marketplace | สร้างใน `.claude/skills/` |
| Hooks config | `hooks/hooks.json` | `settings.json` |

### Marketplace

```
/plugins
```

หา plugins ที่คนอื่นสร้างแล้ว — รวมถึง MCPs บางตัวด้วย

---

## Steps

### Step 1: สำรวจ Plugins Marketplace

```
/plugins
```

> **What this does:** เปิด marketplace แสดง plugins ที่ available
>
> **What to watch:** สังเกตว่า plugins บางตัวเป็น MCP wrappers — MCPs ที่อยู่ใน marketplace manage ผ่าน /plugins ไม่ใช่ /mcp

---

### Step 2: ติดตั้ง frontend-design Plugin

> **Copy this prompt into Claude Code:**
> ```
> Install the frontend-design plugin from the marketplace.
> After installing, show me what skills and capabilities it adds.
> ```
>
> **What this does:** ติดตั้ง plugin และดูว่ามีอะไรเพิ่มมาบ้าง
>
> **What to watch:** Plugin จะเพิ่ม skills ใหม่เข้ามา — สังเกตว่า description ของ skill บอกว่า invoke เมื่อไร

---

### Step 3: ใช้ frontend-design ปรับปรุง Docs Site

> **Copy this prompt into Claude Code:**
> ```
> Use the frontend-design skill to redesign the docs site.
> Current issues:
> - Layout is too plain
> - Sidebar needs better visual hierarchy
> - Chapter cards on homepage look generic
>
> Apply the skill to improve the design while keeping all
> existing functionality working.
> ```
>
> **What this does:** เรียก frontend-design skill ปรับปรุง UI
>
> **What to watch:** สังเกตว่า skill guide Claude ให้ทำตาม process ที่มีโครงสร้าง ไม่ใช่แค่แก้ CSS

---

### Step 4: Verify ทุกอย่างยังทำงาน

> **Copy this prompt into Claude Code:**
> ```
> Start both servers and verify all existing features still work
> after the redesign:
> 1. Homepage shows chapter cards
> 2. Clicking a chapter loads its content
> 3. Search returns results
> 4. Sidebar navigation highlights active chapter
> 5. Changelog page renders
>
> Fix any regressions found.
> ```
>
> **What this does:** Regression test หลัง redesign
>
> **What to watch:** Claude จะ test ทุก feature ที่เคยมีอยู่ก่อน — ไม่ข้ามแม้จะดูไม่น่ามีปัญหา

---

## What You Built

หลังจาก chapter นี้:
- frontend-design plugin ติดตั้งแล้ว
- Docs site มี design ที่ดีขึ้น — layout, sidebar, cards
- เข้าใจความแตกต่างระหว่าง plugins, skills, และ MCPs

---

## Next

→ [Chapter 10: Hooks](../10-hooks/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/09-plugins/README.md
git commit -m "feat: add chapter 09 plugins"
```

---

## Task 11: Chapter 10 — Hooks

**Files:**
- Create: `chapters/10-hooks/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 10: Hooks

## Overview

เรียนรู้วิธี automate behaviors ด้วย Hooks — Claude Code จะทำบางอย่างอัตโนมัติเมื่อเกิด events

**เมื่อจบ chapter นี้คุณจะได้:**
- Auto-format code ด้วย prettier ทุกครั้งที่ Claude แก้ไขไฟล์
- Pre-commit check อัตโนมัติ

---

## Concepts

### Hooks คืออะไร?

Shell commands ที่รันอัตโนมัติเมื่อเกิด events ใน Claude Code:

| Event | เกิดเมื่อ |
|-------|---------|
| `PreToolUse` | ก่อน Claude ใช้ tool |
| `PostToolUse` | หลัง Claude ใช้ tool |
| `Stop` | Claude หยุดทำงาน |
| `Notification` | Claude ต้องการความสนใจ |

### Matchers

กรอง hook ให้ทำงานเฉพาะกับ tools บางตัว:

```json
{
  "matcher": "Write|Edit",   ← ทำงานกับ Write และ Edit tools เท่านั้น
  "hooks": [...]
}
```

### วิธีสร้าง Hooks

**1. ผ่าน /hooks interface:**
```
/hooks
```

**2. แก้ settings.json โดยตรง:**
```json
// .claude/settings.json (project level)
// ~/.claude/settings.json (user level)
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

**Plugins:** ใช้ `hooks/hooks.json` ใน plugin folder แทน settings.json

### Environment Variables ใน Hooks

| Variable | ค่า |
|----------|-----|
| `$CLAUDE_TOOL_INPUT_FILE_PATH` | path ของไฟล์ที่ถูก write/edit |
| `$CLAUDE_TOOL_NAME` | ชื่อ tool ที่ถูกเรียก |
| `$CLAUDE_PROJECT_DIR` | root directory ของ project |

---

## Steps

### Step 1: ดู /hooks Interface

```
/hooks
```

> **What this does:** เปิด interface สำหรับสร้างและจัดการ hooks
>
> **What to watch:** สังเกต event types ที่ available และวิธี configure matchers

---

### Step 2: ให้ Claude สร้าง Auto-Format Hook

> **Copy this prompt into Claude Code:**
> ```
> Create a PostToolUse hook in .claude/settings.json that:
> - Triggers after Write or Edit tool is used
> - Runs prettier on the modified file
> - Only applies to .js, .jsx, .ts, .tsx files (check file extension first)
>
> First install prettier in both frontend and backend:
> npm install -D prettier
>
> Then configure the hook.
> ```
>
> **What this does:** Claude จะ install prettier และเขียน hook config ใน settings.json
>
> **What to watch:** หลังนี้ทุกครั้งที่ Claude เขียนหรือแก้ไฟล์ .tsx prettier จะรันอัตโนมัติ

---

### Step 3: ทดสอบ Auto-Format Hook

> **Copy this prompt into Claude Code:**
> ```
> Test the prettier hook by deliberately writing badly formatted code:
> Add a new utility function to frontend/src/utils.ts with
> inconsistent spacing and no semicolons. Then check if prettier
> fixed it automatically after you saved the file.
> ```
>
> **What this does:** ทดสอบว่า hook ทำงานจริง
>
> **What to watch:** เห็น prettier output ปรากฏหลัง Claude write file — automation ทำงานโดยไม่ต้องสั่ง

---

### Step 4: สร้าง Pre-Commit Warning Hook

> **Copy this prompt into Claude Code:**
> ```
> Add another hook that warns about TODO comments before git commits.
> It should:
> - Trigger on PostToolUse when Bash tool runs a command containing "git commit"
> - Search staged .ts and .tsx files for TODO comments
> - Print filename and line number for each TODO found
> - Don't block the commit, just print warnings
>
> Add this to .claude/settings.json alongside the prettier hook.
> ```
>
> **What this does:** เพิ่ม hook ที่ warn เรื่อง TODOs ก่อน commit
>
> **What to watch:** Hook ทำงาน outside ของ Claude — เป็น shell command จริงๆ

---

## What You Built

หลังจาก chapter นี้:
- `.claude/settings.json` พร้อม 2 hooks
- Auto-prettier ทุกครั้งที่ Claude แก้ไฟล์ .ts/.tsx
- Pre-commit TODO warning

---

## Next

→ [Chapter 11: Output Styles](../11-output-styles/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/10-hooks/README.md
git commit -m "feat: add chapter 10 hooks"
```

---

## Task 12: Chapter 11 — Output Styles

**Files:**
- Create: `chapters/11-output-styles/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 11: Output Styles

## Overview

เรียนรู้วิธีเปลี่ยน "บุคลิก" ของ Claude Code ด้วย Output Styles

**เมื่อจบ chapter นี้คุณจะได้:**
- ลอง built-in output styles ทั้งหมด
- Custom output style สำหรับ generate documentation
- Chapter docs ที่ regenerate ด้วย custom style

---

## Concepts

### Output Styles คืออะไร?

Output Styles เปลี่ยน system prompt ของ Claude Code — โดย default Claude Code ทำงานเป็น "coding assistant" แต่ Output Styles ช่วยให้เปลี่ยนเป็นโหมดอื่นได้

**Built-in Styles:**

| Style | เหมาะกับ |
|-------|---------|
| Default | งาน coding ทั่วไป |
| Explanatory | อธิบายโดยละเอียด เหมาะสำหรับการเรียน |
| Learning | โหมดสอน ตั้งคำถามกลับ ให้เรียนรู้แทนที่จะบอกคำตอบ |

### วิธีใช้

```
/output-style
```

เลือก style จาก list หรือ custom

### Custom Output Style

สร้างไฟล์ใน `.claude/output-styles/`:

```markdown
<!-- .claude/output-styles/documentation-writer.md -->
You are a technical documentation writer.
When generating content:
- Use clear, concise language
- Include code examples for every concept
- Structure with headers, bullets, and tables
- Write for developers who are new to the topic
```

---

## Steps

### Step 1: ลอง Built-in Styles

```
/output-style
```

เลือก "Explanatory" แล้วถาม:

> **Copy this prompt into Claude Code:**
> ```
> Explain how React hooks work.
> ```
>
> **What this does:** Claude ตอบในโหมด Explanatory — อธิบายละเอียดกว่าปกติ
>
> **What to watch:** เปรียบเทียบ response กับที่ได้ในโหมด Default — ความยาว, รายละเอียด, วิธีอธิบาย

---

### Step 2: ลอง Learning Style

เปลี่ยนเป็น Learning mode แล้วถาม:

> **Copy this prompt into Claude Code:**
> ```
> I want to understand how the search feature in this project works.
> ```
>
> **What this does:** Claude จะตั้งคำถามกลับแทนที่จะอธิบายตรงๆ
>
> **What to watch:** สังเกตว่า Claude นำทางให้ค้นหาคำตอบเอง ไม่บอกตรงๆ

---

### Step 3: สร้าง Custom Documentation Style

กลับ Default style ก่อน จากนั้น:

> **Copy this prompt into Claude Code:**
> ```
> Create a custom output style called "doc-writer" in
> .claude/output-styles/doc-writer.md
>
> This style should make Claude:
> - Write clear technical documentation
> - Always include a "Quick Summary" section at the top
> - Use tables for comparisons
> - Include code examples for every technical concept
> - Write in Thai for explanations, English for code
> ```
>
> **What this does:** Claude จะสร้าง output style file
>
> **What to watch:** Output style คือ markdown file ธรรมดา — เข้าใจง่ายและ customize ได้สูง

---

### Step 4: ใช้ Custom Style Regenerate Chapter Content

เปิด custom style ด้วย `/output-style` → เลือก doc-writer แล้ว:

> **Copy this prompt into Claude Code:**
> ```
> Using this documentation style, write an improved version of
> the concepts section for Chapter 03 (How Claude Code Works).
> Save it to chapters/03-how-claude-code-works/README.md,
> replacing only the Concepts section.
> ```
>
> **What this does:** ใช้ custom style regenerate content จริงในไซต์
>
> **What to watch:** Output style เปลี่ยนวิธีที่ Claude เขียน — เนื้อหาเดิม format ใหม่

---

## What You Built

หลังจาก chapter นี้:
- `.claude/output-styles/doc-writer.md` — custom output style
- Concepts section ของ chapter 03 ที่ regenerate ด้วย custom style
- เข้าใจ: output styles เปลี่ยน "บุคลิก" ของ Claude ทั้ง session

---

## Next

→ [Chapter 12: /Insights](../12-insights/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/11-output-styles/README.md
git commit -m "feat: add chapter 11 output styles"
```

---

## Task 13: Chapter 12 — /Insights

**Files:**
- Create: `chapters/12-insights/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 12: /Insights

## Overview

เรียนรู้วิธีดู usage report ของ Claude Code และนำข้อมูลมาสร้าง Project Stats page

**เมื่อจบ chapter นี้คุณจะได้:**
- เข้าใจ usage patterns ของตัวเอง
- หน้า "Project Stats" ใน docs site

---

## Concepts

### /insights คืออะไร?

Command ที่ generate report เกี่ยวกับการใช้งาน Claude Code ของคุณ:

- Token usage per session
- Most-used tools
- Time spent
- Cost breakdown

รันได้จาก project folder ไหนก็ได้:

```
/insights
```

---

## Steps

### Step 1: รัน /insights

```
/insights
```

> **What this does:** Generate report เกี่ยวกับ CC usage
>
> **What to watch:** สังเกต tools ที่ใช้บ่อยที่สุด และ sessions ที่ใช้ token มากที่สุด

---

### Step 2: วิเคราะห์ Report

> **Copy this prompt into Claude Code:**
> ```
> Based on the /insights report, what can you tell me about
> how I've been using Claude Code in this project?
> What tools did I use most? Which sessions were most expensive?
> Any patterns you notice?
> ```
>
> **What this does:** Claude วิเคราะห์ insights data
>
> **What to watch:** Claude interpret data เหมือน data analyst — หา patterns ที่ไม่ obvious

---

### Step 3: สร้าง Project Stats Page

> **Copy this prompt into Claude Code:**
> ```
> Create a Project Stats page for the docs site:
> - frontend/src/pages/Stats.tsx
> - Shows statistics about the project we built:
>   - Number of chapters
>   - Number of features added
>   - Tech stack summary
>   - A "Built with Claude Code" badge section
> - Add route /stats and sidebar link
> - Backend GET /api/stats returns the project statistics
>   (read from package.json files and chapters/ folder structure)
> ```
>
> **What this does:** สร้าง Stats page ที่แสดง project overview
>
> **What to watch:** Claude จะ read หลาย files เพื่อรวบรวม stats — Glob, Read, และ Bash tools ทำงานร่วมกัน

---

### Step 4: เพิ่ม "Learning Journey" Section

> **Copy this prompt into Claude Code:**
> ```
> Add a "Learning Journey" section to the Stats page that shows:
> - All 13 chapters with their topics
> - What was built in each chapter
> - A visual timeline of the project build
>
> Pull this data from the chapters/ folder structure.
> ```
>
> **What this does:** แสดง learning journey ทั้งหมดใน one page
>
> **What to watch:** Claude จะ scan chapters/ folder จริงเพื่อ build the timeline — ไม่ hardcode

---

## What You Built

หลังจาก chapter นี้:
- `Stats.tsx` — project stats และ learning journey page
- `/api/stats` — endpoint รวบรวม project statistics
- Route `/stats` และ sidebar link

---

## Next

→ [Chapter 13: Worktrees](../13-worktrees/README.md)
```

- [ ] **Step 2: Commit**

```bash
git add chapters/12-insights/README.md
git commit -m "feat: add chapter 12 insights"
```

---

## Task 14: Chapter 13 — Worktrees

**Files:**
- Create: `chapters/13-worktrees/README.md`

- [ ] **Step 1: Create file with this exact content**

```markdown
# Chapter 13: Worktrees

## Overview

เรียนรู้วิธีใช้ Git Worktrees เพื่อทำงานหลาย feature พร้อมกันโดยไม่ conflict

**เมื่อจบ chapter นี้คุณจะได้:**
- เข้าใจวิธีใช้ worktrees กับ Claude Code
- Dark mode feature ที่สร้างใน worktree และ merge กลับ main

---

## Concepts

### Worktrees คืออะไร?

Working directory แยกต่างหากที่มี files และ branch ของตัวเอง แต่ **share repo history** กับ main

```
lab_claude_2/          ← main worktree (branch: main)
../lab_claude_2-dark/  ← worktree สำหรับ dark mode (branch: feature/dark-mode)
```

### ทำไมถึงมีประโยชน์?

Multiple Claude Code sessions ทำงาน parallel — แต่ละ session มี file changes แยกกัน ไม่ collide จนกว่าจะ merge

ตัวอย่าง:
- Session 1: develop feature ใหม่ใน worktree
- Session 2: fix bug ใน main
- ทั้งคู่ทำงานพร้อมกัน ไม่รบกวนกัน

### วิธีใช้

**1. บอก Claude ตรงๆ:**
```
Tell Claude Code to use a worktree for this task
```

**2. เริ่ม session ด้วย --worktree:**
```bash
claude --worktree feature-name
```

**3. Subagent frontmatter:**
```yaml
---
isolation: worktree
---
```

### Tips

เพิ่มใน `.gitignore` เพื่อป้องกัน worktree contents ปรากฏเป็น untracked files:

```
.claude/worktrees/
```

### Cleanup

```bash
# ดู worktrees ทั้งหมด
git worktree list

# ลบ worktree
git worktree remove ../lab_claude_2-dark

# merge กลับ main
git merge feature/dark-mode
# หรือ
git rebase feature/dark-mode
```

---

## Steps

### Step 1: ทำความเข้าใจ Worktrees

> **Copy this prompt into Claude Code:**
> ```
> Explain git worktrees to me. How are they different from
> just creating a new branch? When should I use a worktree
> instead of just switching branches?
> ```
>
> **What this does:** Claude อธิบาย worktrees และ use cases
>
> **What to watch:** Key difference: worktree = separate working directory + branch ใช้งานพร้อมกันได้ ต่างจาก branch switching ที่ต้อง commit/stash ก่อนเปลี่ยน

---

### Step 2: สร้าง Worktree สำหรับ Dark Mode

> **Copy this prompt into Claude Code:**
> ```
> Create a git worktree for adding dark mode to the docs site.
> Name the branch feature/dark-mode and the worktree directory
> ../lab_claude_2-dark
>
> Also add .claude/worktrees/ to .gitignore
> ```
>
> **What this does:** Claude จะรัน git worktree commands สร้าง isolated workspace
>
> **What to watch:** สังเกต git commands ที่ใช้ — `git worktree add` สร้าง directory ใหม่พร้อม branch

---

### Step 3: Implement Dark Mode ใน Worktree

> **Copy this prompt into Claude Code:**
> ```
> Switch to working in the worktree ../lab_claude_2-dark and
> add dark mode to the docs site:
> - CSS custom properties for colors (--bg-primary, --text-primary, etc.)
> - A toggle button in the header
> - Persist preference in localStorage
> - Default to system preference (prefers-color-scheme)
>
> Work in the worktree, not the main directory.
> ```
>
> **What this does:** Claude implement feature ใน isolated worktree
>
> **What to watch:** Claude ทำงานใน worktree directory แยกต่างหาก — main directory ไม่ถูกแตะ

---

### Step 4: Verify Main ไม่ถูกแตะ

> **Copy this prompt into Claude Code:**
> ```
> Show me the current state of both worktrees:
> 1. What branch is each worktree on?
> 2. Are there any changes in the main worktree?
> 3. What changed in the feature/dark-mode worktree?
>
> Use git worktree list and git status in each directory.
> ```
>
> **What this does:** Verify isolation ระหว่าง worktrees
>
> **What to watch:** Main worktree ต้องไม่มี changes — dark mode changes อยู่ใน feature branch เท่านั้น

---

### Step 5: Merge Dark Mode กลับ Main

> **Copy this prompt into Claude Code:**
> ```
> Merge the dark mode feature back to main:
> 1. Make sure all changes in feature/dark-mode are committed
> 2. Switch to main branch
> 3. Merge feature/dark-mode
> 4. Resolve any conflicts if they exist
> 5. Remove the worktree after successful merge
>
> Run git worktree list at the end to confirm cleanup.
> ```
>
> **What this does:** Merge และ cleanup worktree
>
> **What to watch:** ถ้ามี merge conflicts Claude จะอ่าน diff และ resolve อย่างระมัดระวัง — ไม่แค่ accept ours/theirs ทั้งหมด

---

## What You Built

หลังจาก chapter นี้ — **Docs Site สมบูรณ์ทุก Feature:**
- Dark mode ที่สร้างผ่าน worktree workflow
- เข้าใจ git worktrees สำหรับ parallel development

**Claude Code skills ที่ได้เรียนตลอด Playbook:**
| Chapter | Skill |
|---------|-------|
| 01-02 | เริ่มใช้งานและตั้งค่า |
| 03-04 | เข้าใจกลไกและ features |
| 05 | plan → code → test → document workflow |
| 06 | MCPs สำหรับ integrations |
| 07 | Subagents สำหรับ parallel work |
| 08 | Skills สำหรับ custom workflows |
| 09 | Plugins จาก marketplace |
| 10 | Hooks สำหรับ automation |
| 11 | Output Styles สำหรับ เปลี่ยนโหมดการทำงาน |
| 12 | /Insights สำหรับ usage analysis |
| 13 | Worktrees สำหรับ isolated development |

---

## ขั้นตอนถัดไป (หลังจบ Playbook)

- ลอง `/security-review` บน project ที่สร้าง
- Deploy site ไปยัง Vercel หรือ Railway
- สร้าง skills เพิ่มเติมสำหรับ workflow ของคุณเอง
- ลอง `claude --worktree` สำหรับ feature ถัดไปที่คุณสร้าง
```

- [ ] **Step 2: Commit**

```bash
git add chapters/13-worktrees/README.md
git commit -m "feat: add chapter 13 worktrees"
```

---

## Task 15: Final Verification

**Files:**
- Read: `README.md` — verify all 13 chapter links resolve

- [ ] **Step 1: Verify all chapter links from root README**

Check that each path in the root README chapter table exists:
- `chapters/01-what-is-claude-code/README.md`
- `chapters/02-installation-setup/README.md`
- `chapters/03-how-claude-code-works/README.md`
- `chapters/04-essential-features/README.md`
- `chapters/05-workflow/README.md`
- `chapters/06-mcps/README.md`
- `chapters/07-subagents/README.md`
- `chapters/08-skills/README.md`
- `chapters/09-plugins/README.md`
- `chapters/10-hooks/README.md`
- `chapters/11-output-styles/README.md`
- `chapters/12-insights/README.md`
- `chapters/13-worktrees/README.md`

Run:
```powershell
Get-ChildItem chapters -Recurse -Filter README.md | Select-Object FullName
```

Expected: 13 README.md files listed.

- [ ] **Step 2: Verify no old chapter folders remain**

```powershell
Get-ChildItem chapters
```

Expected: only `01-` through `13-` folders. No `00-`, no `0x-` folders.

- [ ] **Step 3: Verify no Superpowers references in any chapter**

```bash
grep -r "superpowers\|Superpowers\|obra/superpowers" chapters/
```

Expected: no matches.

- [ ] **Step 4: Verify each chapter has all 5 required sections**

For each README, confirm presence of: `## Overview`, `## Concepts`, `## Steps`, `## What You Built`, `## Next` (chapters 01–12 only; chapter 13 ends the playbook so no Next).

- [ ] **Step 5: Final commit**

```bash
git add -A
git status
git commit -m "feat: complete lab restructure — 13 chapters matching course one-to-one"
```

- [ ] **Step 6: Verify git log**

```bash
git log --oneline
```

Expected: commits for Task 0 through Task 15 present.

---

## Self-Review

**Spec coverage check:**
- ✅ 13 chapters matching course topics one-to-one (spec section: Chapter Content & Progressive Build)
- ✅ No Superpowers references (spec section: Superpowers Exclusion) — grep check in Task 15
- ✅ Chapter 08 covers skill-creator only (spec requirement)
- ✅ Chapter 09 uses frontend-design plugin as example (spec requirement)
- ✅ Every chapter adds something to the progressive docs site (spec section: Progressive Build)
- ✅ Root README updated with 13-chapter table (spec section: Root README Updates)
- ✅ Old 7 folders deleted (spec section: Folder Structure)

**Placeholder scan:** No TBD, TODO, "similar to above", or vague instructions found.

**Consistency check:** All chapter Next links chain correctly (01→02→...→13). Chapter 13 ends with "ขั้นตอนถัดไป" instead of a Next link — correct per spec (last chapter).
