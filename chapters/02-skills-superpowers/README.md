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
> - Is included in App.tsx as a persistent layout element
> ```
>
> **What this does:** Claude จะสร้าง `Sidebar.tsx` และ integrate เข้ากับ App.tsx
>
> **What to watch:** Claude จะอ่าน App.tsx ก่อน แล้วแก้ไขเฉพาะส่วนที่จำเป็น ไม่ rewrite ทั้งไฟล์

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
- `Sidebar.tsx` — navigation component พร้อม active state
- `ChapterPage.tsx` — renders markdown content จาก backend
- `/api/chapters/:slug/content` — endpoint ส่ง markdown content

---

## Next

→ [Chapter 03: Multi-Agent](../03-multi-agent/README.md)
