# Chapter 06: MCPs (Model Context Protocol)

## Overview

เรียนรู้วิธีเชื่อม Claude Code กับเครื่องมือภายนอกผ่าน MCPs

**เมื่อจบ chapter นี้คุณจะได้:**
- Context7 MCP เชื่อมต่อกับ Claude Code
- ส่วน "References" ใน docs site ที่ดึงข้อมูลจาก official CC docs

---

## Concepts

### MCP คืออะไร?

**Model Context Protocol** — มาตรฐานการเชื่อม integrations เข้ากับ Claude Code ทำให้ CC interact กับ services ภายนอกได้

### วิธีติดตั้ง MCP

**ขั้นที่ 1 — เลือก Scope:**
ติดตั้งได้ 2 ระดับ:
- **User level:** ใช้ได้ทุก project `~/.claude/`
- **Project level:** เฉพาะ project นี้ `.claude/`

**ขั้นที่ 2 — รัน Command:**
90% ของ MCPs จะให้ command ตรงๆ:

```bash
claude mcp add <server-name> --transport <method> <server-url-or-command>
```

**Transport methods:**
| Method | เหมาะกับ |
|--------|---------|
| `http` | Remote MCP servers |
| `sse` | Server-Sent Events |
| `local` | Local executable |

**ขั้นที่ 3 — Additional Setup:**
บาง MCP ต้องการ API key หรือ config เพิ่มเติม

**ขั้นที่ 4 — ทดสอบ:**
```
/mcp
```

### MCP vs Plugins

MCPs ที่อยู่ใน Plugins marketplace จะ manage ผ่าน `/plugins` ไม่ใช่ `/mcp`

---

## Steps

### Step 1: ดู MCPs ที่มีอยู่

```
/mcp
```

> **What this does:** แสดง MCPs ที่ install อยู่ทั้งหมด พร้อม status
>
> **What to watch:** สังเกต scope (user vs project) ของแต่ละ MCP

---

### Step 2: ติดตั้ง Context7 MCP

> **Copy this prompt into Claude Code:**
> ```
> Help me install the Context7 MCP at the project level.
> Context7 provides up-to-date documentation for libraries.
> Find the correct installation command and run it.
> After installing, verify it shows up in /mcp.
> ```
>
> **What this does:** Claude จะหาและรัน install command สำหรับ Context7
>
> **What to watch:** Claude จะรัน `claude mcp add` command จริง แล้ว verify ด้วย /mcp

---

### Step 3: ใช้ Context7 ดึง Claude Code Docs

> **Copy this prompt into Claude Code:**
> ```
> Use Context7 to fetch the official Claude Code documentation
> about hooks. What hooks are available and how do they work?
> ```
>
> **What this does:** Claude ใช้ Context7 MCP ดึงข้อมูล real-time จาก official docs
>
> **What to watch:** สังเกตว่า Claude ระบุว่า "using Context7" ก่อนตอบ — ข้อมูลมาจาก docs จริง ไม่ใช่ training data

---

### Step 4: เพิ่ม References Section ใน Docs Site

> **Copy this prompt into Claude Code:**
> ```
> Use Context7 to fetch a summary of Claude Code's main features.
> Then create a References page in the docs site:
> - Create frontend/src/pages/References.tsx
> - Display links to official CC documentation sections
> - Add route /references in App.tsx
> - Add "References" link in Sidebar.tsx
> ```
>
> **What this does:** ใช้ข้อมูลจาก MCP สร้าง page จริงในไซต์
>
> **What to watch:** Claude combine ข้อมูลจาก MCP กับ context ของ project เพื่อสร้าง content ที่ relevant

---

## What You Built

หลังจาก chapter นี้:
- Context7 MCP เชื่อมต่อกับ project
- `References.tsx` — หน้า references ที่ link ไปยัง official docs
- Route `/references` และ sidebar link

---

## Next

→ [Chapter 07: Subagents](../07-subagents/README.md)
