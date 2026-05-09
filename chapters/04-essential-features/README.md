# Chapter 04: Essential Features

## Overview

เรียนรู้ features สำคัญที่ใช้บ่อยที่สุดของ Claude Code

**เมื่อจบ chapter นี้คุณจะได้:**
- ใช้ features ทุกตัวใน chapter นี้ได้คล่อง
- Main layout และ homepage ที่สมบูรณ์ใน docs site

---

## Concepts

### Models

เปลี่ยน model ได้ใน session ปัจจุบัน — Subagents สามารถใช้ model ที่ต่างกันได้

### Modes (Shift-Tab)

กด `Shift+Tab` เพื่อสลับโหมด:

| โหมด | เหมาะกับ |
|------|---------|
| Normal | งานทั่วไป |
| Plan | สำหรับ beginners หรือ feature ใหม่ใหญ่ๆ — Claude วางแผนก่อน implement |
| Auto-accept | Claude ทำงานต่อเนื่องโดยไม่รอ confirm |

### Adding Context

- **`@` to tag files** — พิมพ์ `@` แล้ว filename เพื่อแนบไฟล์เข้า context
- **Images** — drag-and-drop หรือ paste ด้วย `Ctrl+V`
- **`/compact`** — ย่อ conversation ให้สั้นลงโดยไม่เสีย context สำคัญ

### Keyboard Shortcuts สำคัญ

| Shortcut | ทำอะไร |
|----------|---------|
| `Esc Esc` | ยกเลิก response และล้าง message ที่กำลังพิมพ์ |
| `Ctrl+L` | ล้าง message ที่กำลังพิมพ์ |
| `Shift+Tab` | สลับโหมด |

### Commands อื่นๆ ที่มีประโยชน์

| Command | ทำอะไร |
|---------|---------|
| `/copy` | copy response ล่าสุดไปยัง clipboard |
| `/export` | export chat ทั้งหมดเป็นไฟล์ |
| `/help` | ดู help dialog |
| `/ide` | ตรวจสอบ IDE extension |
| `/keybindings` | ดูและแก้ keyboard shortcuts |
| `/permissions` | จัดการ tools ที่ CC ใช้ได้ |
| `/rename` | เปลี่ยนชื่อ conversation |
| `/resume` | เปิด conversation เก่า |
| `/security-review` | วิเคราะห์ pending changes |
| `/theme` | เปลี่ยน light/dark mode |
| `/vim` | toggle vim editing mode |

### .claude Folder

```
.claude/
├── settings.json     ← project-level settings
├── settings.local.json ← local overrides (gitignore this)
├── agents/           ← custom subagents
├── memory/           ← memory files
└── output-styles/    ← custom output styles
```

---

## Steps

### Step 1: ลอง Planning Mode

กด `Shift+Tab` จนเห็น "Plan" mode แล้วพิมพ์:

> **Copy this prompt into Claude Code:**
> ```
> 
> I want to build the main layout for the docs site. It should have:
> - A fixed sidebar on the left showing chapter links
> - A main content area on the right
> - A header with the site title and a search bar
>
> Plan this out before building anything.
> Create a phased implementation plan with Markdown checkboxes so progress can be tracked > during implementation.
>
> ```
>
กด `Esc` + `Shift+Tab` ออกจาก Plan Mode
> ```
> Save the plan to @docs/my-plan/layout-plan.md 
> ```
> **What this does:** ใน Plan mode Claude จะวางแผนก่อน implement
>
> **What to watch:** สังเกตว่า Claude แสดง plan ก่อนและรอ confirm ก่อนทำ — ต่างจาก normal mode

---

### Step 2: ใช้ @ เพื่อ Tag Files ทำให้ Claude ไม่ต้องไล่อ่านทุกไฟล์

> **Copy this prompt into Claude Code:**
> ```
> @[ตามด้วยชื่อไฟล์] 
> ```
>
> **What this does:** แนบไฟล์เข้า context โดยตรง — Claude เห็นเนื้อหาจริงของไฟล์
>
> **What to watch:** ดูว่า Claude reference เนื้อหาจาก files ที่ tag ได้แม่นยำ

---

### Step 3: Implement ตาม plan ที่วางไว้

> **Copy this prompt into Claude Code:**
> ```
> Implement the first 6 unchecked implementation tasks from that plan.
> Focus only on code changes required for those tasks.
> Before editing, briefly summarize which 6 tasks you are going to implement.
> After implementation:
> - update the checklist in docs/my-plan/layout-plan.md by marking completed items
> - summarize what changed
> - list any remaining blockers or assumptions
>
> ```
>
> **What this does:** Claude จะสร้าง layout components และ integrate เข้ากับ routing
>
> **What to watch:** Claude จะอ่าน App.tsx ก่อน แล้วแก้ไขเฉพาะส่วนที่จำเป็น

---

### Step 4: สร้าง Homepage

> **Copy this prompt into Claude Code:**
> ```
> Update the HomePage component to:
> - Show "Claude Code Playbook" as the main title
> - Fetch and display all 13 chapters as cards from GET /api/chapters
> - Each card shows: chapter number, title, and what you'll learn
> - Clicking a card navigates to /chapters/:slug
>
> Also add GET /api/chapters to the backend if it doesn't exist yet.
> It should read the chapters/ folder and return chapter metadata.
> ```
>
> **What this does:** สร้าง homepage ที่แสดง chapters ทั้งหมด
>
> **What to watch:** Claude จะ coordinate frontend และ backend ใน response เดียว

---

### Step 5: ทดสอบด้วย /compact

เมื่อ conversation ยาวมาก ให้รัน:

```
/compact
```

> **What this does:** ย่อ conversation history โดยไม่เสีย context สำคัญ
>
> **What to watch:** หลัง /compact Claude ยังจำ project context ได้ — เพราะ CLAUDE.md ถูกโหลดใหม่อัตโนมัติ

---

## What You Built

หลังจาก chapter นี้:
- `Layout.tsx` — main layout พร้อม sidebar + header
- `Sidebar.tsx` — chapter navigation
- `HomePage.tsx` — แสดง chapter cards
- ทักษะ: @ tagging, planning mode, /compact, keyboard shortcuts

---

## Next

→ [Chapter 05: Workflow](../05-workflow/README.md)
