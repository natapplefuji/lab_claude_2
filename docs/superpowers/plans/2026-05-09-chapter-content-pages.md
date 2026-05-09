# Chapter Content Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a `ChapterPage` component that fetches a chapter's README.md from the backend and renders it as HTML, replacing the current placeholder.

**Architecture:** The backend exposes `GET /api/chapters/:slug/content` which reads `chapters/:slug/README.md` from disk and returns `{ content: string }`. The frontend `ChapterPage` fetches that endpoint using the `:slug` URL param and renders the markdown via `marked`. The existing routing param is renamed from `:id` to `:slug` and `chapters.ts` paths are updated to use full directory names.

**Tech Stack:** React 18, react-router-dom v7, marked (new), Express 5, ts-node, TypeScript

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `backend/src/routes/chapters.ts` | `GET /api/chapters/:slug/content` handler |
| Modify | `backend/src/index.ts` | Register chapters router + CORS header |
| Create | `frontend/src/pages/ChapterPage.tsx` | Fetch + render markdown page |
| Modify | `frontend/src/App.tsx` | Swap `:id` → `:slug`, use `ChapterPage` |
| Modify | `frontend/src/data/chapters.ts` | Update all paths to full slug format |

## Risks

1. **Path traversal** — The backend constructs a file path from the user-supplied `:slug`. An attacker could send `../../etc/passwd`. Mitigation: validate slug matches `/^[a-z0-9-]+$/` before use; reject anything else with 400.
2. **CORS** — Frontend runs on port 5173, backend on 3001. Without a CORS header the fetch will be blocked. Mitigation: add `Access-Control-Allow-Origin: *` in the backend response (or register the `cors` npm package).
3. **Slug mismatch** — Current `chapters.ts` paths use `/chapters/01` but the actual directories are `01-what-is-claude-code`. All 13 entries need updating in the same commit; stale links will 404 until then.
4. **marked XSS** — `marked` renders HTML from markdown. Since the source files are our own repo content, the risk is acceptable for this learning project. Don't render user-supplied markdown with this setup.
5. **Missing `src/routes/` directory** — `backend/src/routes/` doesn't exist yet. Create it as part of Task 1.

---

### Task 1: Backend route — GET /api/chapters/:slug/content

**Files:**
- Create: `backend/src/routes/chapters.ts`
- Modify: `backend/src/index.ts`

- [ ] **Step 1: Create `backend/src/routes/chapters.ts`**

```typescript
import { Router, Request, Response } from 'express';
import { readFile } from 'fs/promises';
import path from 'path';

const router = Router();

const SLUG_RE = /^[a-z0-9-]+$/;

router.get('/:slug/content', async (req: Request, res: Response) => {
  const { slug } = req.params;

  if (!SLUG_RE.test(slug)) {
    res.status(400).json({ error: 'Invalid slug' });
    return;
  }

  const filePath = path.join(
    __dirname,
    '..',
    '..',
    '..',
    'chapters',
    slug,
    'README.md'
  );

  try {
    const content = await readFile(filePath, 'utf-8');
    res.json({ content });
  } catch {
    res.status(404).json({ error: 'Chapter not found' });
  }
});

export default router;
```

> **Note on `__dirname`:** With `ts-node` and `"module": "commonjs"`, `__dirname` resolves to `backend/src/routes/`. Three `..` levels reach the repo root where `chapters/` lives.

- [ ] **Step 2: Register the router and add CORS in `backend/src/index.ts`**

```typescript
import express from 'express';
import chaptersRouter from './routes/chapters';

const app = express();
const PORT = 3001;

app.use(express.json());

app.use((_req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/chapters', chaptersRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

- [ ] **Step 3: Start the backend and manually verify the route**

```bash
cd backend && npx ts-node src/index.ts
```

In a separate terminal:
```bash
curl http://localhost:3001/api/chapters/01-what-is-claude-code/content
```

Expected: JSON with a `content` key containing the README.md text (first chars should be `# `).

```bash
curl http://localhost:3001/api/chapters/../../etc/passwd/content
```

Expected: `{"error":"Invalid slug"}`

- [ ] **Step 4: Commit**

```bash
git add backend/src/routes/chapters.ts backend/src/index.ts
git commit -m "feat: add GET /api/chapters/:slug/content endpoint"
```

---

### Task 2: Install marked in frontend

**Files:**
- Modify: `frontend/package.json` (via npm install)

- [ ] **Step 1: Install marked and its types**

```bash
cd frontend && npm install marked @types/marked
```

- [ ] **Step 2: Verify installation**

```bash
cd frontend && node -e "import('marked').then(m => console.log(m.marked.parse('# ok')))"
```

Expected output: `<h1>ok</h1>\n`

- [ ] **Step 3: Commit**

```bash
git add frontend/package.json frontend/package-lock.json
git commit -m "feat: install marked for markdown rendering"
```

---

### Task 3: ChapterPage component

**Files:**
- Create: `frontend/src/pages/ChapterPage.tsx`

- [ ] **Step 1: Create `frontend/src/pages/ChapterPage.tsx`**

```tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { marked } from "marked";

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ok"; html: string };

export default function ChapterPage() {
  const { slug } = useParams<{ slug: string }>();
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    if (!slug) return;
    setState({ status: "loading" });

    fetch(`http://localhost:3001/api/chapters/${slug}/content`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ content: string }>;
      })
      .then(({ content }) => {
        const html = marked.parse(content) as string;
        setState({ status: "ok", html });
      })
      .catch((err: Error) => {
        setState({ status: "error", message: err.message });
      });
  }, [slug]);

  if (state.status === "loading") return <p>กำลังโหลด...</p>;
  if (state.status === "error") return <p>เกิดข้อผิดพลาด: {state.message}</p>;

  return (
    <div
      className="chapter-content"
      dangerouslySetInnerHTML={{ __html: state.html }}
    />
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/pages/ChapterPage.tsx
git commit -m "feat: add ChapterPage component with markdown rendering"
```

---

### Task 4: Wire routing and update chapter slugs

**Files:**
- Modify: `frontend/src/App.tsx`
- Modify: `frontend/src/data/chapters.ts`

- [ ] **Step 1: Update `frontend/src/data/chapters.ts` with full slugs**

Replace the entire file:

```typescript
export interface Chapter {
  id: string;
  title: string;
  path: string;
}

export const chapters: Chapter[] = [
  { id: "01", title: "Claude Code คืออะไร?", path: "/chapters/01-what-is-claude-code" },
  { id: "02", title: "การติดตั้งและตั้งค่า", path: "/chapters/02-installation-setup" },
  { id: "03", title: "Claude Code ทำงานอย่างไร?", path: "/chapters/03-how-claude-code-works" },
  { id: "04", title: "ฟีเจอร์สำคัญ", path: "/chapters/04-essential-features" },
  { id: "05", title: "Workflow ที่ได้ผล", path: "/chapters/05-workflow" },
  { id: "06", title: "MCPs", path: "/chapters/06-mcps" },
  { id: "07", title: "Subagents", path: "/chapters/07-subagents" },
  { id: "08", title: "Skills", path: "/chapters/08-skills" },
  { id: "09", title: "Plugins", path: "/chapters/09-plugins" },
  { id: "10", title: "Hooks", path: "/chapters/10-hooks" },
  { id: "11", title: "Output Styles", path: "/chapters/11-output-styles" },
  { id: "12", title: "/Insights", path: "/chapters/12-insights" },
  { id: "13", title: "Worktrees", path: "/chapters/13-worktrees" },
];
```

- [ ] **Step 2: Update `frontend/src/App.tsx` to use `ChapterPage`**

Replace the entire file:

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HowItWorks from "./pages/HowItWorks";
import ChapterPage from "./pages/ChapterPage";

function Home() {
  return (
    <div>
      <h1>Claude Code Playbook</h1>
      <p>เลือก chapter จากแถบด้านซ้ายเพื่อเริ่มเรียนรู้</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="chapters/:slug" element={<ChapterPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

- [ ] **Step 3: Start the frontend dev server and verify**

```bash
cd frontend && npm run dev
```

Open `http://localhost:5173` in a browser:
1. Click "Claude Code คืออะไร?" in the sidebar → URL becomes `/chapters/01-what-is-claude-code` → README content renders with headings and code blocks
2. Click "Workflow ที่ได้ผล" → URL becomes `/chapters/05-workflow` → renders correctly
3. Navigate to a non-existent chapter (e.g. `/chapters/99-fake`) → shows "เกิดข้อผิดพลาด: HTTP 404"

- [ ] **Step 4: Commit**

```bash
git add frontend/src/App.tsx frontend/src/data/chapters.ts
git commit -m "feat: wire ChapterPage into routing with full slug paths"
```

---

## Self-Review

**Spec coverage:**
- ✅ ChapterPage reads `:slug` from URL params (`useParams`)
- ✅ Fetches from `GET /api/chapters/:slug/content`
- ✅ Renders HTML via `marked.parse()`
- ✅ Backend route reads `chapters/:slug/README.md`

**Placeholder scan:** None found — all steps contain concrete code.

**Type consistency:**
- `slug` param name: used consistently across `useParams<{ slug: string }>()`, route `path="chapters/:slug"`, and backend `req.params.slug`
- `{ content: string }` response shape: matches between backend `res.json({ content })` and frontend `Promise<{ content: string }>`
- `marked.parse()` returns `string | Promise<string>` — cast to `string` is safe because no async plugins are configured
