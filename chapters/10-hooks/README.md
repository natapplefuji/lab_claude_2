# Chapter 10: Hooks

## Overview

เรียนรู้วิธี automate behaviors ด้วย Hooks — Claude Code จะทำบางอย่างอัตโนมัติเมื่อเกิด events

**เมื่อจบ chapter นี้คุณจะได้:**
- Auto-format code ด้วย prettier ทุกครั้งที่ Claude แก้ไขไฟล์
- Pre-commit check อัตโนมัติ

---

## Concepts

### Hooks คืออะไร?

Shell commands ที่รันอัตโนมัติเมื่อเกิด events ใน Claude Code:

| Event | เกิดเมื่อ |
|-------|---------|
| `PreToolUse` | ก่อน Claude ใช้ tool |
| `PostToolUse` | หลัง Claude ใช้ tool |
| `Stop` | Claude หยุดทำงาน |
| `Notification` | Claude ต้องการความสนใจ |

### Matchers

กรอง hook ให้ทำงานเฉพาะกับ tools บางตัว:

```json
{
  "matcher": "Write|Edit",
  "hooks": [...]
}
```

### วิธีสร้าง Hooks

**1. ผ่าน /hooks interface:**
```
/hooks
```

**2. แก้ settings.json โดยตรง:**
```json
// .claude/settings.json (project level)
// ~/.claude/settings.json (user level)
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

**Plugins:** ใช้ `hooks/hooks.json` ใน plugin folder แทน settings.json

### Environment Variables ใน Hooks

| Variable | ค่า |
|----------|-----|
| `$CLAUDE_TOOL_INPUT_FILE_PATH` | path ของไฟล์ที่ถูก write/edit |
| `$CLAUDE_TOOL_NAME` | ชื่อ tool ที่ถูกเรียก |
| `$CLAUDE_PROJECT_DIR` | root directory ของ project |

---

## Steps

### Step 1: ดู /hooks Interface

```
/hooks
```

> **What this does:** เปิด interface สำหรับสร้างและจัดการ hooks
>
> **What to watch:** สังเกต event types ที่ available และวิธี configure matchers

---

### Step 2: ให้ Claude สร้าง Auto-Format Hook

> **Copy this prompt into Claude Code:**
> ```
> Create a PostToolUse hook in .claude/settings.json that:
> - Triggers after Write or Edit tool is used
> - Runs prettier on the modified file
> - Only applies to .js, .jsx, .ts, .tsx files (check file extension first)
>
> First install prettier in both frontend and backend:
> npm install -D prettier
>
> Then configure the hook.
> ```
>
> **What this does:** Claude จะ install prettier และเขียน hook config ใน settings.json
>
> **What to watch:** หลังนี้ทุกครั้งที่ Claude เขียนหรือแก้ไฟล์ .tsx prettier จะรันอัตโนมัติ

---

### Step 3: ทดสอบ Auto-Format Hook

> **Copy this prompt into Claude Code:**
> ```
> Test the prettier hook by deliberately writing badly formatted code:
> Add a new utility function to frontend/src/utils.ts with
> inconsistent spacing and no semicolons. Then check if prettier
> fixed it automatically after you saved the file.
> ```
>
> **What this does:** ทดสอบว่า hook ทำงานจริง
>
> **What to watch:** เห็น prettier output ปรากฏหลัง Claude write file — automation ทำงานโดยไม่ต้องสั่ง

---

### Step 4: สร้าง Pre-Commit Warning Hook

> **Copy this prompt into Claude Code:**
> ```
> Add another hook that warns about TODO comments before git commits.
> It should:
> - Trigger on PostToolUse when Bash tool runs a command containing "git commit"
> - Search staged .ts and .tsx files for TODO comments
> - Print filename and line number for each TODO found
> - Don't block the commit, just print warnings
>
> Add this to .claude/settings.json alongside the prettier hook.
> ```
>
> **What this does:** เพิ่ม hook ที่ warn เรื่อง TODOs ก่อน commit
>
> **What to watch:** Hook ทำงาน outside ของ Claude — เป็น shell command จริงๆ

---

## What You Built

หลังจาก chapter นี้:
- `.claude/settings.json` พร้อม 2 hooks
- Auto-prettier ทุกครั้งที่ Claude แก้ไฟล์ .ts/.tsx
- Pre-commit TODO warning

---

## Next

→ [Chapter 11: Output Styles](../11-output-styles/README.md)
