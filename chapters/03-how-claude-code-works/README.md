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

Claude จำข้อมูลข้าม sessions ด้วย memory files ใน `.claude/memory/` — จะเรียนรายละเอียดใน chapter 05 ที่สร้าง hooks & settings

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
