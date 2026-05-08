# Chapter 00: Getting Started

## Overview

เรียนรู้ว่า Claude Code คืออะไร ทำงานอย่างไร และเริ่มต้นใช้งานได้ทันที

**เมื่อจบ chapter นี้คุณจะได้:** folder structure พร้อมสำหรับ build docs site

---

## Concepts

### Claude Code คืออะไร?

Claude Code คือ AI coding assistant ที่ทำงานใน terminal โดยตรง ต่างจาก chatbot ทั่วไปตรงที่ Claude Code:

- **อ่านไฟล์จริง** — เข้าถึง codebase ของคุณได้โดยตรง
- **รัน commands** — สั่ง git, npm, test ได้เอง
- **เขียนและแก้ไขไฟล์** — สร้างและแก้ code ได้โดยตรง
- **จำ context** — รู้ว่าคุณกำลังทำอะไรอยู่ตลอด session

### วิธีติดตั้ง

```bash
npm install -g @anthropic-ai/claude-code
```

จากนั้นรัน:

```bash
claude
```

### คำสั่งพื้นฐาน

| คำสั่ง | ทำอะไร |
|--------|---------|
| `claude` | เปิด Claude Code ใน folder ปัจจุบัน |
| `/help` | ดู commands ทั้งหมด |
| `/clear` | ล้าง conversation |
| `Ctrl+C` | หยุด Claude |
| `Escape` | ยกเลิก response ที่กำลัง generate |

---

## Steps

### Step 1: เปิด Claude Code

เปิด terminal ใน folder `lab_claude_2` แล้วรัน:

```bash
claude
```

---

### Step 2: ดู Tools ที่ Claude มี

> **Copy this prompt into Claude Code:**
> ```
> Show me all the tools you have access to. List each tool name 
> with a one-sentence description of what it does. I want to 
> understand your full capabilities before we start building.
> ```
>
> **What this does:** Claude จะ list tools ทั้งหมดที่มี เช่น Read, Edit, Write, Bash, Glob, Grep
>
> **What to watch:** สังเกตว่า Claude มีทั้ง tools สำหรับอ่านไฟล์, เขียนไฟล์, และรัน commands — ไม่ใช่แค่ตอบคำถาม

---

### Step 3: Initialize Project Structure

> **Copy this prompt into Claude Code:**
> ```
> I'm starting a new project to build a Claude Code documentation 
> website. The project is already set up in this folder. 
> 
> Please read all files and folders here and give me a summary 
> of the current structure. Then tell me what we'll be building 
> together as we go through this playbook.
> ```
>
> **What this does:** Claude จะอ่านไฟล์ทั้งหมดใน folder และ summarize project
>
> **What to watch:** สังเกตว่า Claude ใช้ Glob หรือ Read tools เพื่ออ่านโครงสร้างก่อน แล้วค่อยตอบ — ไม่ได้เดาจาก training data

---

### Step 4: ทำความรู้จัก CLAUDE.md

> **Copy this prompt into Claude Code:**
> ```
> Create a CLAUDE.md file in the root of this project. 
> It should document:
> 1. What this project is (Claude Code learning playbook)
> 2. The tech stack (React + Vite + TypeScript frontend, Node.js/Express + TypeScript backend)
> 3. How to run the project once it's built (npm commands)
> 4. Any conventions we should follow
> ```
>
> **What this does:** Claude จะสร้าง CLAUDE.md ซึ่งเป็นไฟล์ที่ Claude อ่านทุก session เพื่อจำ context ของ project
>
> **What to watch:** CLAUDE.md คือ "permanent memory" ของ project — Claude จะอ้างอิงไฟล์นี้ทุกครั้งที่เปิด session ใหม่

---

## What You Built

หลังจาก chapter นี้:
- เข้าใจว่า Claude Code ทำงานอย่างไร
- มี CLAUDE.md ที่เก็บ context ของ project
- พร้อมเริ่ม build จริงใน chapter ถัดไป

---

## Next

→ [Chapter 01: Core Workflow](../01-core-workflow/README.md)
