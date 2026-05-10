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
