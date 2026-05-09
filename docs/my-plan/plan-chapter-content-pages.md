# Chapter Content Pages Plan

## Context

The layout shell is already built (see `plan-for-layout.md`). `ChapterDetail.tsx` is a stub that only prints the slug. The goal is to make it fetch and render the actual chapter README as HTML using marked.js.

---

## Design

```
Browser /chapters/:slug
        │
        ▼
ChapterDetail.tsx
  useParams() → slug
  fetch GET /api/chapters/:slug/content
        │
        ▼
  backend: chapters.ts (new route)
  reads /chapters/:slug/README.md → returns raw markdown text
        │
        ▼
  frontend: marked(markdownText) → HTML string
  dangerouslySetInnerHTML (sanitized with DOMPurify)
```

---

## Files

### Modify
| File | Change |
|------|--------|
| `frontend/src/pages/ChapterDetail.tsx` | Replace stub with fetch + marked render |
| `backend/src/routes/chapters.ts` | Add `GET /:slug/content` route |

### Create
None — all scaffolding already exists.

### New dependencies (frontend)
| Package | Why |
|---------|-----|
| `marked` | Markdown → HTML conversion (types bundled since v5) |
| `dompurify` + `@types/dompurify` | Sanitize rendered HTML before `dangerouslySetInnerHTML` |

Install with:
```bash
cd frontend && npm install marked dompurify
cd frontend && npm install -D @types/dompurify
```

---

## Implementation Steps

### Step 1 — Backend: add `/content` route in `chapters.ts`

Add after the existing `router.get('/')` handler:

```ts
router.get('/:slug/content', (req, res) => {
  const { slug } = req.params

  // Guard: only allow known directory-name pattern to prevent path traversal
  if (!/^\d{2}-[a-z0-9-]+$/.test(slug)) {
    return res.status(400).json({ error: 'Invalid slug' })
  }

  const readmePath = path.join(CHAPTERS_DIR, slug, 'README.md')

  if (!fs.existsSync(readmePath)) {
    return res.status(404).json({ error: 'Chapter not found' })
  }

  const content = fs.readFileSync(readmePath, 'utf-8')
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.send(content)
})
```

### Step 2 — Frontend: implement `ChapterDetail.tsx`

```tsx
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { marked } from 'marked'
import DOMPurify from 'dompurify'

export default function ChapterDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [html, setHtml] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return
    setLoading(true)
    fetch(`http://localhost:3001/api/chapters/${slug}/content`)
      .then(res => {
        if (!res.ok) throw new Error(`ไม่พบบทที่ ${slug}`)
        return res.text()
      })
      .then(md => {
        const dirty = marked(md) as string
        setHtml(DOMPurify.sanitize(dirty))
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return <p>กำลังโหลด...</p>
  if (error) return <p style={{ color: 'red' }}>{error}</p>
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}
```

### Step 3 — Fix Sidebar slug vs id mismatch (pre-existing bug)

`Sidebar.tsx` currently links to `/chapters/${ch.id}` (a number like `5`), but the route expects `:slug` (a string like `05-workflow`). The `/content` route validates against `/^\d{2}-[a-z0-9-]+$/` so numeric IDs will be rejected.

**Fix:** Update `Sidebar.tsx` to use `ch.slug` instead of `ch.id`:
```tsx
// before
<NavLink to={`/chapters/${ch.id}`}>
// after
<NavLink to={`/chapters/${ch.slug}`}>
```

This also requires that the `Chapter` type passed to `Sidebar` includes a `slug` field (already present in the backend response).

---

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| **Path traversal** — malicious slug like `../../etc/passwd` lets attacker read arbitrary files | Medium (URL is user-controlled) | Regex guard `/^\d{2}-[a-z0-9-]+$/` in backend before `path.join` |
| **XSS via marked output** — README contains `<script>` or malicious HTML | Low (local files, trusted authors) | DOMPurify sanitizes output before `dangerouslySetInnerHTML` |
| **CORS** — frontend (5173) calling backend (3001) | Low (likely already configured for chapters list) | Verify `cors()` middleware in `backend/src/index.ts` covers all routes |
| **`marked` async API** — `marked()` returns `string \| Promise<string>` since v5 | Medium | Cast to `string` (synchronous default) or `await marked.parse(md)` with async |
| **Sidebar id/slug mismatch** — links navigate to a numeric ID which fails slug validation | High (pre-existing bug) | Fix in Step 3 above |

---

## Verification

1. Start backend: `cd backend && npx ts-node src/index.ts`
2. Test route directly: `curl http://localhost:3001/api/chapters/01-intro/content` — should return raw markdown
3. Test bad slug: `curl http://localhost:3001/api/chapters/../etc/passwd` — should return 400
4. Start frontend: `cd frontend && npm run dev`
5. Click a chapter in the sidebar — URL becomes `/chapters/01-intro`, rendered markdown appears
6. Headings, code blocks, bullet lists all render correctly
7. Navigating between chapters updates content without full page reload
