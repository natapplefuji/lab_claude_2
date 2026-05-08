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
