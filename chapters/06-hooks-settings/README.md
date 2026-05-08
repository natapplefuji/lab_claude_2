# Chapter 06: Hooks & Settings

## Overview

เรียนรู้วิธี automate behaviors ด้วย Hooks และ Settings — ทำให้ Claude Code ทำงานอัตโนมัติเมื่อเกิด events บางอย่าง

**เมื่อจบ chapter นี้คุณจะได้:**
- Auto-format เมื่อ save files
- Pre-commit checks อัตโนมัติ
- Docs site ที่ complete ทุก feature

---

## Concepts

### Hooks คืออะไร?

Hooks คือ shell commands ที่รันอัตโนมัติเมื่อเกิด events ใน Claude Code:

| Event | Hook | ตัวอย่างการใช้ |
|-------|------|--------------|
| `PostToolUse` | หลัง Claude ใช้ tool | format file หลัง edit |
| `PreToolUse` | ก่อน Claude ใช้ tool | validate ก่อน write |
| `Stop` | เมื่อ Claude หยุด | แสดง summary |
| `Notification` | เมื่อ Claude แจ้งเตือน | เล่นเสียง |

### settings.json

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "npx prettier --write \"$CLAUDE_TOOL_INPUT_FILE_PATH\""
          }
        ]
      }
    ]
  }
}
```

### Environment Variables ใน Hooks

| Variable | ค่า |
|----------|-----|
| `$CLAUDE_TOOL_INPUT_FILE_PATH` | path ของไฟล์ที่ถูก write/edit |
| `$CLAUDE_TOOL_NAME` | ชื่อ tool ที่ถูกเรียก |
| `$CLAUDE_PROJECT_DIR` | root directory ของ project |

---

## Steps

### Step 1: ดู Settings ปัจจุบัน

> **Copy this prompt into Claude Code:**
> ```
> Show me the current .claude/settings.json for this project. 
> What hooks and permissions are configured? 
> If the file doesn't exist, show me the default settings structure.
> ```
>
> **What this does:** Claude จะอ่านหรือสร้าง settings.json
>
> **What to watch:** settings.json แยกเป็น project-level (`.claude/settings.json`) และ user-level (`~/.claude/settings.json`) — project settings override user settings

---

### Step 2: ตั้ง Auto-Format Hook

> **Copy this prompt into Claude Code:**
> ```
> Add a PostToolUse hook to .claude/settings.json that:
> - Triggers after Write or Edit tool is used
> - Runs prettier on the modified file
> - Only applies to .ts, .tsx files (skip markdown)
> 
> First install prettier: npm install -D prettier in both 
> frontend and backend. Then configure the hook.
> ```
>
> **What this does:** Claude จะ install prettier และ configure hook ใน settings.json
>
> **What to watch:** หลังจากนี้ ทุกครั้งที่ Claude เขียนหรือแก้ไฟล์ .ts/.tsx prettier จะรันอัตโนมัติ — ลองสั่งให้ Claude แก้ไฟล์ใดๆ และดู prettier run

---

### Step 3: ตั้ง Pre-Commit Hook

> **Copy this prompt into Claude Code:**
> ```
> Add a hook that runs before every git commit:
> - Check all staged .ts and .tsx files for TODO comments
> - If any are found, print them with file name and line number
> - Don't block the commit, just warn
> 
> Add this as a PostToolUse hook that triggers on Bash tool 
> when the command contains "git commit".
> ```
>
> **What this does:** Claude จะเพิ่ม hook ที่ scan TODO comments ก่อน commit
>
> **What to watch:** Hook ทำงาน outside ของ Claude — เป็น shell command จริงๆ ที่ระบบรัน

---

### Step 4: ทดสอบ Hooks

> **Copy this prompt into Claude Code:**
> ```
> Test the hooks we just set up:
> 1. Edit any .tsx file and add some ugly formatting (extra spaces, 
>    no semicolons) — prettier should auto-fix it
> 2. Add a // TODO: test comment to a file, stage it, and try 
>    to commit — the pre-commit hook should warn about it
> 
> Show me the output of each hook running.
> ```
>
> **What this does:** ทดสอบทั้ง 2 hooks
>
> **What to watch:** Hook output จะปรากฏใน Claude Code terminal — เห็น automation ทำงานจริง

---

### Step 5: Celebrate — Docs Site Complete!

> **Copy this prompt into Claude Code:**
> ```
> We've completed all 6 chapters! Start both frontend and backend 
> servers. Give me a summary of everything we built:
> - All the features in the docs site
> - All the Claude Code skills we used
> - The URLs to access the completed site
> ```
>
> **What this does:** Claude จะ summarize project ทั้งหมดที่สร้างมา
>
> **What to watch:** นี่คือ full Claude Code workflow ตั้งแต่ต้นจนจบ — brainstorming, planning, multi-agent, API integration, memory, hooks

---

## What You Built

หลังจาก chapter นี้ — **Docs Site สมบูรณ์:**
- Auto-format hook ด้วย prettier
- Pre-commit TODO scanner
- `.claude/settings.json` ที่ configured ครบ

**และ Claude Code skills ที่ได้เรียนรู้ทั้งหมด:**
- Core workflow (brainstorming → plan → implement)
- Skills & slash commands
- Parallel agents
- Claude API + streaming + caching
- Memory system
- Hooks & settings

---

## ขั้นตอนถัดไป (หลังจบ Playbook)

- ลอง `/security-review` บน project ที่สร้าง
- ลอง `/ultrareview` เพื่อ review code quality
- สร้าง custom skill ด้วย `/skill-creator`
- Deploy site ไปยัง Vercel หรือ Railway
