# Chapter 04: Claude API Integration

## Overview

เรียนรู้วิธีเอา Claude API มาใส่ใน project จริง — ใช้ Anthropic SDK, prompt caching, และ streaming

**เมื่อจบ chapter นี้คุณจะได้:**
- "Ask Claude" widget ใน docs site — ถาม Claude เกี่ยวกับเนื้อหาที่กำลังอ่านได้

---

## Concepts

### Anthropic SDK

```bash
npm install @anthropic-ai/sdk
```

การเรียก API พื้นฐาน:

```typescript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const response = await client.messages.create({
  model: 'claude-sonnet-4-6',
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Hello' }]
});
```

### Prompt Caching

เมื่อส่ง context เดิมซ้ำๆ (เช่น chapter content เป็น system prompt) ใช้ caching ประหยัด cost:

```typescript
{
  role: 'user',
  content: [
    {
      type: 'text',
      text: chapterContent,
      cache_control: { type: 'ephemeral' }  // cache ส่วนนี้
    },
    {
      type: 'text', 
      text: userQuestion   // ส่วนนี้ไม่ cache (เปลี่ยนทุก request)
    }
  ]
}
```

### Streaming

แทนที่จะรอ response ทั้งหมด ใช้ streaming แสดง token ทีละตัว:

```typescript
const stream = client.messages.stream({ ... });
for await (const chunk of stream) {
  if (chunk.type === 'content_block_delta') {
    res.write(chunk.delta.text);
  }
}
```

---

## Steps

### Step 1: ตั้งค่า API Key

สร้างไฟล์ `.env` ใน `/backend`:

```
ANTHROPIC_API_KEY=your_key_here
```

> **Copy this prompt into Claude Code:**
> ```
> Add dotenv support to the backend. Install dotenv and @types/dotenv, 
> add import 'dotenv/config' at the top of index.ts, and 
> add .env to .gitignore. Don't commit the actual API key.
> ```
>
> **What this does:** Claude จะ setup dotenv และตรวจสอบว่า .env ถูก gitignore แล้ว
>
> **What to watch:** Claude จะเพิ่ม `.env` ใน `.gitignore` อัตโนมัติ — เพราะรู้ว่า API key ไม่ควร commit

---

### Step 2: สร้าง /api/ask Endpoint

> **Copy this prompt into Claude Code:**
> ```
> Create POST /api/ask in the backend that:
> - Accepts { question, chapterContent } in request body
> - Calls Claude API (claude-sonnet-4-6) with streaming
> - Uses prompt caching on chapterContent (it's the same per chapter)
> - System prompt: "You are a helpful assistant for a Claude Code 
>   learning playbook. Answer questions based on the chapter content 
>   provided. Be concise."
> - Streams the response back to the client using Server-Sent Events
> 
> Install @anthropic-ai/sdk first.
> ```
>
> **What this does:** สร้าง streaming endpoint ที่ใช้ Anthropic SDK พร้อม prompt caching
>
> **What to watch:** Claude จะเขียน Server-Sent Events boilerplate — สังเกต headers ที่ต้องตั้งสำหรับ SSE (`Content-Type: text/event-stream`)

---

### Step 3: สร้าง AskClaude Frontend Component

> **Copy this prompt into Claude Code:**
> ```
> Create an AskClaude.tsx component that:
> - Has a text input for the question
> - On submit, calls POST /api/ask with the question and 
>   current chapter content (pass as prop: chapterContent)
> - Displays the streamed response token by token as it arrives
> - Shows a loading state while waiting
> - Has a "Clear" button to reset
> 
> Add this component at the bottom of ChapterPage.tsx, 
> passing the current chapter markdown as chapterContent prop.
> ```
>
> **What this does:** สร้าง React component ที่ consume streaming API
>
> **What to watch:** Claude จะใช้ `fetch` กับ `ReadableStream` เพื่อ consume SSE — เทคนิคที่ไม่ trivial แต่ Claude จัดการได้

---

### Step 4: ทดสอบ Ask Claude

> **Copy this prompt into Claude Code:**
> ```
> Start both servers and test the Ask Claude feature:
> 1. Navigate to Chapter 01
> 2. Ask: "What is the core workflow in Claude Code?"
> 3. Verify the response streams in gradually
> 4. Ask: "What comes after brainstorming?"
> 
> If there are any errors, check the browser console and 
> backend logs, then fix them.
> ```
>
> **What this does:** ทดสอบ feature ครบ flow
>
> **What to watch:** Claude จะ check ทั้ง browser console และ server logs เพื่อ debug

---

## What You Built

หลังจาก chapter นี้:
- `AskClaude.tsx` — streaming chat widget ที่ aware ของ chapter content
- `/api/ask` — backend route พร้อม Anthropic SDK, streaming, และ prompt caching
- ความเข้าใจ: prompt caching ช่วยลด cost เมื่อส่ง context เดิมซ้ำๆ

---

## Next

→ [Chapter 05: Memory System](../05-memory-system/README.md)
