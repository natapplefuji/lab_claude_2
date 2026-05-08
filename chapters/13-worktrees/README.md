# Chapter 13: Worktrees

## Overview

เรียนรู้วิธีใช้ Git Worktrees เพื่อทำงานหลาย feature พร้อมกันโดยไม่ conflict

**เมื่อจบ chapter นี้คุณจะได้:**
- เข้าใจวิธีใช้ worktrees กับ Claude Code
- Dark mode feature ที่สร้างใน worktree และ merge กลับ main

---

## Concepts

### Worktrees คืออะไร?

Working directory แยกต่างหากที่มี files และ branch ของตัวเอง แต่ **share repo history** กับ main

```
lab_claude_2/          ← main worktree (branch: main)
../lab_claude_2-dark/  ← worktree สำหรับ dark mode (branch: feature/dark-mode)
```

### ทำไมถึงมีประโยชน์?

Multiple Claude Code sessions ทำงาน parallel — แต่ละ session มี file changes แยกกัน ไม่ collide จนกว่าจะ merge

ตัวอย่าง:
- Session 1: develop feature ใหม่ใน worktree
- Session 2: fix bug ใน main
- ทั้งคู่ทำงานพร้อมกัน ไม่รบกวนกัน

### วิธีใช้

**1. บอก Claude ตรงๆ:**
```
Tell Claude Code to use a worktree for this task
```

**2. เริ่ม session ด้วย --worktree:**
```bash
claude --worktree feature-name
```

**3. Subagent frontmatter:**
```yaml
---
isolation: worktree
---
```

### Tips

เพิ่มใน `.gitignore` เพื่อป้องกัน worktree contents ปรากฏเป็น untracked files:

```
.claude/worktrees/
```

### Cleanup

```bash
# ดู worktrees ทั้งหมด
git worktree list

# ลบ worktree
git worktree remove ../lab_claude_2-dark

# merge กลับ main
git merge feature/dark-mode
# หรือ
git rebase feature/dark-mode
```

---

## Steps

### Step 1: ทำความเข้าใจ Worktrees

> **Copy this prompt into Claude Code:**
> ```
> Explain git worktrees to me. How are they different from
> just creating a new branch? When should I use a worktree
> instead of just switching branches?
> ```
>
> **What this does:** Claude อธิบาย worktrees และ use cases
>
> **What to watch:** Key difference: worktree = separate working directory + branch ใช้งานพร้อมกันได้ ต่างจาก branch switching ที่ต้อง commit/stash ก่อนเปลี่ยน

---

### Step 2: สร้าง Worktree สำหรับ Dark Mode

> **Copy this prompt into Claude Code:**
> ```
> Create a git worktree for adding dark mode to the docs site.
> Name the branch feature/dark-mode and the worktree directory
> ../lab_claude_2-dark
>
> Also add .claude/worktrees/ to .gitignore
> ```
>
> **What this does:** Claude จะรัน git worktree commands สร้าง isolated workspace
>
> **What to watch:** สังเกต git commands ที่ใช้ — `git worktree add` สร้าง directory ใหม่พร้อม branch

---

### Step 3: Implement Dark Mode ใน Worktree

> **Copy this prompt into Claude Code:**
> ```
> Switch to working in the worktree ../lab_claude_2-dark and
> add dark mode to the docs site:
> - CSS custom properties for colors (--bg-primary, --text-primary, etc.)
> - A toggle button in the header
> - Persist preference in localStorage
> - Default to system preference (prefers-color-scheme)
>
> Work in the worktree, not the main directory.
> ```
>
> **What this does:** Claude implement feature ใน isolated worktree
>
> **What to watch:** Claude ทำงานใน worktree directory แยกต่างหาก — main directory ไม่ถูกแตะ

---

### Step 4: Verify Main ไม่ถูกแตะ

> **Copy this prompt into Claude Code:**
> ```
> Show me the current state of both worktrees:
> 1. What branch is each worktree on?
> 2. Are there any changes in the main worktree?
> 3. What changed in the feature/dark-mode worktree?
>
> Use git worktree list and git status in each directory.
> ```
>
> **What this does:** Verify isolation ระหว่าง worktrees
>
> **What to watch:** Main worktree ต้องไม่มี changes — dark mode changes อยู่ใน feature branch เท่านั้น

---

### Step 5: Merge Dark Mode กลับ Main

> **Copy this prompt into Claude Code:**
> ```
> Merge the dark mode feature back to main:
> 1. Make sure all changes in feature/dark-mode are committed
> 2. Switch to main branch
> 3. Merge feature/dark-mode
> 4. Resolve any conflicts if they exist
> 5. Remove the worktree after successful merge
>
> Run git worktree list at the end to confirm cleanup.
> ```
>
> **What this does:** Merge และ cleanup worktree
>
> **What to watch:** ถ้ามี merge conflicts Claude จะอ่าน diff และ resolve อย่างระมัดระวัง — ไม่แค่ accept ours/theirs ทั้งหมด

---

## What You Built

หลังจาก chapter นี้ — **Docs Site สมบูรณ์ทุก Feature:**
- Dark mode ที่สร้างผ่าน worktree workflow
- เข้าใจ git worktrees สำหรับ parallel development

**Claude Code skills ที่ได้เรียนตลอด Playbook:**
| Chapter | Skill |
|---------|-------|
| 01-02 | เริ่มใช้งานและตั้งค่า |
| 03-04 | เข้าใจกลไกและ features |
| 05 | plan → code → test → document workflow |
| 06 | MCPs สำหรับ integrations |
| 07 | Subagents สำหรับ parallel work |
| 08 | Skills สำหรับ custom workflows |
| 09 | Plugins จาก marketplace |
| 10 | Hooks สำหรับ automation |
| 11 | Output Styles สำหรับเปลี่ยนโหมดการทำงาน |
| 12 | /Insights สำหรับ usage analysis |
| 13 | Worktrees สำหรับ isolated development |

---

## ขั้นตอนถัดไป (หลังจบ Playbook)

- ลอง `/security-review` บน project ที่สร้าง
- Deploy site ไปยัง Vercel หรือ Railway
- สร้าง skills เพิ่มเติมสำหรับ workflow ของคุณเอง
- ลอง `claude --worktree` สำหรับ feature ถัดไปที่คุณสร้าง
