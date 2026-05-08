# Chapter 03: Multi-Agent & Parallel Agents

## Overview

เรียนรู้วิธี dispatch หลาย agents ทำงานพร้อมกัน — เพิ่ม speed และจัดการ tasks ที่ independent ได้พร้อมกัน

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
> Agent 1 (Frontend): Create SearchBar.tsx component that:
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
- `SearchBar.tsx` — search input พร้อม dropdown results
- `/api/search` — backend route ที่ scan markdown files
- ประสบการณ์ใช้ parallel agents สร้าง feature 2 ฝั่งพร้อมกัน

---

## Next

→ [Chapter 04: Claude API](../04-claude-api/README.md)
