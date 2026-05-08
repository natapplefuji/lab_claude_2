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

Skills คือ "training document" ที่สอน Claude ทำ Task แบบเฉพาะเจาะจง

> "Skills are modular, self-contained packages that extend Claude's capabilities by providing specialized knowledge, workflows, and tools. Think of them as 'onboarding guides' for specific domains or tasks."

**2 ประเภทของ Skills:**

| ประเภท | ทำอะไร |
|--------|--------|
| Reference | ใส่แหล่งความรู้และ preferences ที่ Claude ไม่สามารถรู้เองได้ |
| Task | step-by-step instructions สำหรับงานเฉพาะ |

### Anatomy ของ Skill

```
.claude/skills/my-skill/
├── SKILL.md          ← required — เนื้อหาหลักของ skill
├── reference.md      ← detailed API docs - loaded when needed
├── examples.md       ← optional — ตัวอย่างการใช้
└── scripts/
    └── helper.py     ← optional — scripts ช่วยเสริม
```

**Frontmatter ใน SKILL.md:**

```yaml
---
name: my-skill
description: อธิบายว่า skill นี้ทำอะไร — Claude ใช้ตัดสินใจว่าจะ invoke เมื่อไร
allowed-tools: Read, Write, Bash
model: claude-sonnet-4-6
---
## Task
- 1...
- 2...
## Additional resources

- For complete API details, see [reference.md](reference.md)
- For usage examples, see [examples.md](examples.md)
```

### วิธี Invoke Skills

- **อัตโนมัติ** — Claude code อาจ invoke เมื่อ description match กับ task
- **ผ่าน prompt** — "Use the changelog skill"
- **Slash command** — `/my-skill`

### Skill-Creator

Anthropic มี skill สำเร็จรูปสำหรับสร้าง skills:
[github.com/anthropics/skills/tree/main/skills/skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator)

---

## Steps

### Step 1: สำรวจ Skills ที่มีอยู่

> **Run this command**
> ```
> /skills
> ```
> หรือ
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
