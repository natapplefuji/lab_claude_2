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
