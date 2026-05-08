# Chapter 02: Installation & Setup

## Overview

ติดตั้ง Claude Code และตั้งค่า project ให้พร้อมสร้างงานจริง

**เมื่อจบ chapter นี้คุณจะได้:**
- Claude Code ติดตั้งและทำงานได้
- `CLAUDE.md` ที่สมบูรณ์เป็น "memory" ของ project
- โครงสร้าง frontend และ backend พร้อม dependencies

---

## Concepts

### วิธีติดตั้ง Claude Code

1. สมัครบัญชีที่ [anthropic.com/claude-code](https://www.anthropic.com/claude-code)
2. ติดตั้งผ่าน command line:

```bash
npm install -g @anthropic-ai/claude-code
```

**Pete's Recommendation:** ใช้ CLI version — ให้อิสระมากที่สุดและ customize ได้เต็มที่

### วิธีเริ่มใช้งาน

```bash
cd your-project-folder
claude
```

### Claude Code ใช้งานได้หลายช่องทาง

| ช่องทาง | เหมาะกับ |
|---------|---------|
| CLI (แนะนำ) | ยืดหยุ่นที่สุด, customize ได้ |
| IDE Extension | ทำงานใน VS Code / JetBrains |
| Web (claude.ai/code) | ไม่ต้องติดตั้ง |
| Desktop App | Mac/Windows |

### CLAUDE.md คืออะไร?

ไฟล์ที่ Claude อ่านทุกครั้งที่เริ่ม session ใหม่ — เป็น "permanent memory" ของ project เก็บข้อมูลเกี่ยวกับโปรเจค tech stack และ conventions ที่ใช้

---

## Steps

### Step 1: สร้าง CLAUDE.md ด้วย /init

เปิด terminal ใน folder `lab_claude_2` แล้วรัน:

```bash
claude
```

จากนั้นพิมพ์:

```
/init
```

> **What this does:** Claude จะสร้าง CLAUDE.md อัตโนมัติโดยอ่านโครงสร้าง project ก่อน
>
> **What to watch:** Claude จะ scan ไฟล์ทั้งหมดก่อนเขียน CLAUDE.md — สังเกตว่ามันหาข้อมูลอะไรบ้างก่อนสร้างไฟล์

---

### Step 2: ปรับปรุง CLAUDE.md ให้สมบูรณ์

> **Copy this prompt into Claude Code:**
> ```
> Update CLAUDE.md to include:
> 1. Project: Claude Code learning playbook — we're building a docs site about Claude Code
> 2. Tech stack: React + Vite + TypeScript (frontend), Node.js/Express + TypeScript (backend)
> 3. Run commands:
>    - Frontend: cd frontend && npm run dev (port 5173)
>    - Backend: cd backend && node src/index.js (port 3001)
> 4. Conventions: Thai language for UI text, English for code and comments
> ```
>
> **What this does:** Claude จะแก้ไข CLAUDE.md ให้ครบถ้วน
>
> **What to watch:** Claude จะอ่าน CLAUDE.md ที่มีอยู่ก่อน แล้วแก้ไขเฉพาะส่วนที่จำเป็น ไม่ rewrite ทั้งไฟล์

---

### Step 3: ตั้งค่า Frontend Project

> **Copy this prompt into Claude Code:**
> ```
> Set up the frontend project in the /frontend folder:
> 1. Initialize a React + Vite + TypeScript project
> 2. Install react-router-dom for routing
> 3. Create a basic App.tsx that shows "Claude Code Playbook" as a heading
> 4. Make sure npm run dev starts without errors
> ```
>
> **What this does:** Claude จะสร้างและตั้งค่า React project ทั้งหมด
>
> **What to watch:** Claude จะรัน npm commands จริงและ verify ว่า install ได้ก่อนบอกว่าเสร็จ

---

### Step 4: ตั้งค่า Backend Project

> **Copy this prompt into Claude Code:**
> ```
> Set up the backend project in the /backend folder:
> 1. Initialize a Node.js + TypeScript project
> 2. Install express, @types/express, and ts-node
> 3. Create src/index.ts with Express server on port 3001
> 4. Add GET /health that returns { status: "ok" }
> 5. Verify the server starts without errors
> ```
>
> **What this does:** Claude จะสร้าง Express server พร้อม TypeScript
>
> **What to watch:** Claude จะ verify ว่า server รันได้จริงก่อนบอกว่าเสร็จ

---

## What You Built

หลังจาก chapter นี้:
- `CLAUDE.md` สมบูรณ์ — Claude จะจำ context นี้ทุก session
- `frontend/` — React + Vite + TypeScript พร้อมใช้งาน
- `backend/` — Express server รันบน port 3001

---

## Next

→ [Chapter 03: How Claude Code Works](../03-how-claude-code-works/README.md)
