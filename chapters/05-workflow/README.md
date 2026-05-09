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
> What files will you create or modify? What are the risks? Please save plan to @doc/my-plan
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
