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
