# Chapter 01: What is Claude Code?

## Overview

ทำความรู้จักกับ Claude Code — AI agent ที่ทำงานใน terminal โดยตรง

**เมื่อจบ chapter นี้คุณจะได้:**
- เข้าใจความสามารถที่แท้จริงของ Claude Code
- `spec.md` เป็นเอกสาร project สำหรับ docs site ที่จะสร้างตลอด playbook นี้

---

## Concepts

### Claude Code คืออะไร?

Claude Code คือ agentic coding tool ที่อ่าน codebase ของคุณ แก้ไขไฟล์ รันคำสั่ง และทำงานร่วมกับ development tools ของคุณได้ ใช้งานได้ทั้งใน terminal, IDE, desktop app และ browser

ต่างจาก chatbot ทั่วไปตรงที่ Claude Code **Action ได้ Deliver งานออกมาได้** — ไม่ได้แค่chat ตอบกลับมา

---

## Steps

### Step 1: ทดสอบความสามารถของ Claude Code

> **Copy this prompt into Claude Code:**
> ```
> Introduce yourself. What are you exactly, and what can you do?
> Give me a short answer (1 sentence) and a detailed answer.
> List your actual capabilities — what actions can you take
> in this project folder right now? 
> ```
>
> **What this does:** Claude จะอธิบายตัวเองและ list tools ที่มีทั้งหมด
>
> **What to watch:** สังเกตว่า Claude บอกความสามารถที่เป็น actions จริง (อ่านไฟล์, รัน commands, แก้ไขโค้ด) ไม่ใช่แค่ตอบคำถาม

---

### Step 2: สำรวจโครงสร้าง Project

> **Copy this prompt into Claude Code:**
> ```
> Read all the files and folders in this project directory.
> Give me a summary of what's here and what we'll be building
> together throughout this course.
> ```
>
> **What this does:** Claude จะใช้ Glob และ Read tools เพื่ออ่านโครงสร้างทั้งหมดก่อนตอบ
>
> **What to watch:** สังเกตว่า Claude อ่านไฟล์จริงก่อนตอบ ไม่ได้เดาจาก training data — ดู tool calls ที่ปรากฏ

---

### Step 3: สร้าง Project Spec

> **Copy this prompt into Claude Code:**
> ```
> Create a file called spec.md in the root of this project.
> It should describe:
> 1. What we're building: a documentation website about Claude Code
> 2. Tech stack: React + Vite + TypeScript frontend, Node.js/Express backend
> 3. Features the site will have: chapter list, content pages, search, Ask Claude widget
> 4. How it will be built: chapter by chapter, using Claude Code to build it
> ```
>
> **What this does:** Claude จะสร้าง spec.md เป็นเอกสารอ้างอิงตลอด playbook
>
> **What to watch:** Claude จะสร้างไฟล์จริงด้วย Write tool ไม่ใช่แค่แสดงเนื้อหาใน chat

---

## What You Built

หลังจาก chapter นี้:
- เข้าใจว่า Claude Code คือ AI agent ที่ลงมือทำได้จริง ไม่ใช่แค่ chatbot
- `spec.md` — เอกสารอ้างอิงสำหรับ project ทั้งหมด

---

## Next

→ [Chapter 02: Installation & Setup](../02-installation-setup/README.md)
