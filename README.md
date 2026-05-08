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
| 01 | [What is Claude Code?](chapters/01-what-is-claude-code/README.md) | CC คืออะไร ทำอะไรได้บ้าง | spec.md สำหรับ project ทั้งหมด |
| 02 | [Installation & Setup](chapters/02-installation-setup/README.md) | ติดตั้ง, CLI vs IDE, CLAUDE.md | CLAUDE.md + โครงสร้าง frontend/backend |
| 03 | [How Claude Code Works](chapters/03-how-claude-code-works/README.md) | Context window, limits, thinking, memories | หน้า "How CC Works" ใน docs site |
| 04 | [Essential Features](chapters/04-essential-features/README.md) | Models, modes, @ context, commands | Main layout + homepage |
| 05 | [Workflow](chapters/05-workflow/README.md) | plan → code → test → document | React app + Express server |
| 06 | [MCPs](chapters/06-mcps/README.md) | Model Context Protocol, วิธีติดตั้ง | เชื่อม Context7 MCP + References section |
| 07 | [Subagents](chapters/07-subagents/README.md) | Subagents คืออะไร, วิธีสร้างและใช้ | Search feature ด้วย parallel agents |
| 08 | [Skills](chapters/08-skills/README.md) | Skill anatomy, skill-creator | Changelog page จาก custom skill |
| 09 | [Plugins](chapters/09-plugins/README.md) | Plugins คืออะไร, marketplace | ปรับ UI ด้วย frontend-design plugin |
| 10 | [Hooks](chapters/10-hooks/README.md) | Events, matchers, settings.json | Auto-lint + format hook |
| 11 | [Output Styles](chapters/11-output-styles/README.md) | Output modes, custom styles | Custom style + regenerate docs |
| 12 | [/Insights](chapters/12-insights/README.md) | Usage report, /insights command | Project Stats page |
| 13 | [Worktrees](chapters/13-worktrees/README.md) | Isolated branches, parallel sessions | New feature via worktree + merge |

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
├── Topic              ← course notes อ้างอิง
├── chapters/          ← เนื้อหา playbook ทีละ chapter
├── docs/              ← spec และ plan ที่เกิดขึ้นระหว่างเรียน
├── frontend/          ← React app (สร้างใน chapter 05)
└── backend/           ← Node.js/Express (สร้างใน chapter 05)
```
