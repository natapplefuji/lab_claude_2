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
