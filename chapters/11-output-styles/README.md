# Chapter 11: Output Styles

## Overview

เรียนรู้วิธีเปลี่ยน "บุคลิก" ของ Claude Code ด้วย Output Styles

**เมื่อจบ chapter นี้คุณจะได้:**
- ลอง built-in output styles ทั้งหมด
- Custom output style สำหรับ generate documentation
- Chapter docs ที่ regenerate ด้วย custom style

---

## Concepts

### Output Styles คืออะไร?

Output Styles เปลี่ยน system prompt ของ Claude Code — โดย default Claude Code ทำงานเป็น "coding assistant" แต่ Output Styles ช่วยให้เปลี่ยนเป็นโหมดอื่นได้

**Built-in Styles:**

| Style | เหมาะกับ |
|-------|---------|
| Default | งาน coding ทั่วไป |
| Explanatory | อธิบายโดยละเอียด เหมาะสำหรับการเรียน |
| Learning | โหมดสอน ตั้งคำถามกลับ ให้เรียนรู้แทนที่จะบอกคำตอบ |

### วิธีใช้

```
/output-style
```

เลือก style จาก list หรือ custom

### Custom Output Style

สร้างไฟล์ใน `.claude/output-styles/`:

```markdown
<!-- .claude/output-styles/documentation-writer.md -->
You are a technical documentation writer.
When generating content:
- Use clear, concise language
- Include code examples for every concept
- Structure with headers, bullets, and tables
- Write for developers who are new to the topic
```

---

## Steps

### Step 1: ลอง Built-in Styles

```
/output-style
```

เลือก "Explanatory" แล้วถาม:

> **Copy this prompt into Claude Code:**
> ```
> Explain how React hooks work.
> ```
>
> **What this does:** Claude ตอบในโหมด Explanatory — อธิบายละเอียดกว่าปกติ
>
> **What to watch:** เปรียบเทียบ response กับที่ได้ในโหมด Default — ความยาว, รายละเอียด, วิธีอธิบาย

---

### Step 2: ลอง Learning Style

เปลี่ยนเป็น Learning mode แล้วถาม:

> **Copy this prompt into Claude Code:**
> ```
> I want to understand how the search feature in this project works.
> ```
>
> **What this does:** Claude จะตั้งคำถามกลับแทนที่จะอธิบายตรงๆ
>
> **What to watch:** สังเกตว่า Claude นำทางให้ค้นหาคำตอบเอง ไม่บอกตรงๆ

---

### Step 3: สร้าง Custom Documentation Style

กลับ Default style ก่อน จากนั้น:

> **Copy this prompt into Claude Code:**
> ```
> Create a custom output style called "doc-writer" in
> .claude/output-styles/doc-writer.md
>
> This style should make Claude:
> - Write clear technical documentation
> - Always include a "Quick Summary" section at the top
> - Use tables for comparisons
> - Include code examples for every technical concept
> - Write in Thai for explanations, English for code
> ```
>
> **What this does:** Claude จะสร้าง output style file
>
> **What to watch:** Output style คือ markdown file ธรรมดา — เข้าใจง่ายและ customize ได้สูง

---

### Step 4: ใช้ Custom Style Regenerate Chapter Content

เปิด custom style ด้วย `/output-style` → เลือก doc-writer แล้ว:

> **Copy this prompt into Claude Code:**
> ```
> Using this documentation style, write an improved version of
> the concepts section for Chapter 03 (How Claude Code Works).
> Save it to chapters/03-how-claude-code-works/README.regenerated.md,
> replacing only the Concepts section.
> ```
>
> **What this does:** ใช้ custom style regenerate content จริงในไซต์
>
> **What to watch:** Output style เปลี่ยนวิธีที่ Claude เขียน — เนื้อหาเดิม format ใหม่

> **หมายเหตุ:** prompt นี้บันทึกไปยัง `README.regenerated.md` ไม่ใช่ไฟล์ต้นฉบับ เพื่อให้ chapter 03 ดั้งเดิมยังคงอยู่ครบถ้วน

---

## What You Built

หลังจาก chapter นี้:
- `.claude/output-styles/doc-writer.md` — custom output style
- Concepts section ของ chapter 03 ที่ regenerate ด้วย custom style
- เข้าใจ: output styles เปลี่ยน "บุคลิก" ของ Claude ทั้ง session

---

## Next

→ [Chapter 12: /Insights](../12-insights/README.md)
