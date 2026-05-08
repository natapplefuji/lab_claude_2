# Claude Code Playbook

เรียน Claude Code แบบ hands-on — สร้าง project จริงทีละ step

## เกี่ยวกับ Playbook นี้

Playbook นี้สอนการใช้ Claude Code โดยการสร้าง **documentation website** เกี่ยวกับ Claude Code ไปพร้อมกัน ทุก chapter จะมี prompt พร้อม copy ไปวางใน Claude Code ได้เลย

เมื่อเรียนจบทุก chapter คุณจะได้:
- ทักษะการใช้ Claude Code แบบ end-to-end
- Website จริงที่ทำงานได้ (React + Node.js) ที่สร้างด้วย Claude Code

## Prerequisites

- Node.js 18+ ติดตั้งแล้ว
- Git ติดตั้งแล้ว
- Claude Code ติดตั้งแล้ว (`npm install -g @anthropic-ai/claude-code`)
- มีพื้นฐาน JavaScript / React บ้าง

## Chapters

| # | Chapter | เรียนอะไร | เพิ่มอะไรใน project |
|---|---------|-----------|-------------------|
| 00 | [Getting Started](chapters/00-getting-started/README.md) | Claude Code คืออะไร, ติดตั้ง, คำสั่งพื้นฐาน | สร้าง folder structure ทั้งหมด |
| 01 | [Core Workflow](chapters/01-core-workflow/README.md) | brainstorming → plan → implement | React app + Express server + homepage |
| 02 | [Skills & Superpowers](chapters/02-skills-superpowers/README.md) | Slash commands, skills | Sidebar navigation + chapter pages |
| 03 | [Multi-Agent](chapters/03-multi-agent/README.md) | Parallel agents, worktrees | Search feature |
| 04 | [Claude API](chapters/04-claude-api/README.md) | Anthropic SDK, caching, streaming | "Ask Claude" widget |
| 05 | [Memory System](chapters/05-memory-system/README.md) | Memory files, cross-session context | Progress tracking |
| 06 | [Hooks & Settings](chapters/06-hooks-settings/README.md) | Hooks, settings.json | Automated behaviors |

## วิธีใช้ Playbook

1. เปิด terminal ใน folder นี้
2. รัน `claude` เพื่อเปิด Claude Code
3. เปิด chapter README ที่ต้องการ
4. Copy prompt แต่ละ step ไปวางใน Claude Code
5. อ่าน "What to watch" เพื่อเข้าใจว่า Claude ทำอะไรอยู่

## Project Structure

```
lab_claude_2/
├── README.md          ← คุณอยู่ที่นี่
├── chapters/          ← เนื้อหา playbook ทีละ chapter
├── docs/              ← spec และ plan ที่เกิดขึ้นระหว่างเรียน
├── frontend/          ← React app (สร้างใน chapter 01)
└── backend/           ← Node.js/Express (สร้างใน chapter 01)
```
