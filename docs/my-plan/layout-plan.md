# Main Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a docs-site shell with a fixed header (title + search bar), a fixed left sidebar (13 chapter links), and a scrollable main content area — wired into the existing React Router setup.

**Architecture:** A single `Layout` component owns the `searchTerm` state and renders `Header` + `Sidebar` as siblings above/beside a `<main>` outlet. The sidebar reads from a static `chapters.ts` data file and filters its list by `searchTerm`. CSS Grid positions the three zones without JavaScript.

**Tech Stack:** React 19, React Router v7, TypeScript, pure CSS (CSS custom properties already defined in `src/index.css`), Vite.

---

## Files

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `frontend/src/data/chapters.ts` | Static chapter metadata array |
| Create | `frontend/src/components/Header.tsx` | Site title + search `<input>` |
| Create | `frontend/src/components/Sidebar.tsx` | Fixed sidebar with filtered chapter `<Link>`s |
| Create | `frontend/src/components/Layout.tsx` | Grid shell — owns `searchTerm` state, renders Header + Sidebar + children |
| Create | `frontend/src/components/Layout.css` | Grid layout, fixed positioning, scrollable main |
| Modify | `frontend/src/App.tsx` | Wrap route outlet with `<Layout>` |
| Create | `docs/my-plan.md` | Copy of this plan saved in the project |

---

## Phase 1 — Chapter Data

### Task 1: Create chapter metadata

**Files:**
- Create: `frontend/src/data/chapters.ts`

- [x] **Step 1: Create the chapters data file**

```ts
// frontend/src/data/chapters.ts
export interface Chapter {
  id: string;       // "01", "02", ...
  title: string;    // Thai display title
  path: string;     // route path e.g. "/chapters/01"
}

export const chapters: Chapter[] = [
  { id: "01", title: "Claude Code คืออะไร?", path: "/chapters/01" },
  { id: "02", title: "การติดตั้งและตั้งค่า", path: "/chapters/02" },
  { id: "03", title: "Claude Code ทำงานอย่างไร?", path: "/chapters/03" },
  { id: "04", title: "ฟีเจอร์สำคัญ", path: "/chapters/04" },
  { id: "05", title: "Workflow ที่ได้ผล", path: "/chapters/05" },
  { id: "06", title: "MCPs", path: "/chapters/06" },
  { id: "07", title: "Subagents", path: "/chapters/07" },
  { id: "08", title: "Skills", path: "/chapters/08" },
  { id: "09", title: "Plugins", path: "/chapters/09" },
  { id: "10", title: "Hooks", path: "/chapters/10" },
  { id: "11", title: "Output Styles", path: "/chapters/11" },
  { id: "12", title: "/Insights", path: "/chapters/12" },
  { id: "13", title: "Worktrees", path: "/chapters/13" },
];
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/data/chapters.ts
git commit -m "feat: add chapter metadata"
```

---

## Phase 2 — Components

### Task 2: Header component

**Files:**
- Create: `frontend/src/components/Header.tsx`

- [x] **Step 1: Create Header**

```tsx
// frontend/src/components/Header.tsx
interface HeaderProps {
  searchTerm: string;
  onSearch: (value: string) => void;
}

export default function Header({ searchTerm, onSearch }: HeaderProps) {
  return (
    <header className="site-header">
      <span className="site-title">Claude Code Playbook</span>
      <input
        className="search-bar"
        type="search"
        placeholder="ค้นหา chapter..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        aria-label="ค้นหา chapter"
      />
    </header>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/Header.tsx
git commit -m "feat: add Header component"
```

---

### Task 3: Sidebar component

**Files:**
- Create: `frontend/src/components/Sidebar.tsx`

- [x] **Step 1: Create Sidebar**

```tsx
// frontend/src/components/Sidebar.tsx
import { NavLink } from "react-router-dom";
import type { Chapter } from "../data/chapters";

interface SidebarProps {
  chapters: Chapter[];
}

export default function Sidebar({ chapters }: SidebarProps) {
  return (
    <nav className="sidebar" aria-label="บท">
      <ul className="chapter-list">
        {chapters.map((ch) => (
          <li key={ch.id}>
            <NavLink
              to={ch.path}
              className={({ isActive }) =>
                isActive ? "chapter-link chapter-link--active" : "chapter-link"
              }
            >
              <span className="chapter-num">{ch.id}</span>
              <span className="chapter-title">{ch.title}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      {chapters.length === 0 && (
        <p className="sidebar-empty">ไม่พบ chapter ที่ตรงกัน</p>
      )}
    </nav>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/Sidebar.tsx
git commit -m "feat: add Sidebar component"
```

---

### Task 4: Layout component

**Files:**
- Create: `frontend/src/components/Layout.tsx`

- [x] **Step 1: Create Layout**

```tsx
// frontend/src/components/Layout.tsx
import { useState, useMemo } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { chapters } from "../data/chapters";
import "./Layout.css";

export default function Layout() {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = useMemo(
    () =>
      chapters.filter(
        (ch) =>
          ch.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ch.id.includes(searchTerm)
      ),
    [searchTerm]
  );

  return (
    <div className="layout">
      <Header searchTerm={searchTerm} onSearch={setSearchTerm} />
      <div className="layout-body">
        <Sidebar chapters={filtered} />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
```

> `<Outlet />` is the React Router v7 way to render the matched child route inside a layout route. Layout.tsx replaces the need for passing `children` manually.

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/Layout.tsx
git commit -m "feat: add Layout component"
```

---

## Phase 3 — Styles

### Task 5: Layout CSS

**Files:**
- Create: `frontend/src/components/Layout.css`

- [x] **Step 1: Create Layout.css**

```css
/* frontend/src/components/Layout.css */

/* ── Layout shell ── */
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100svh;
}

/* ── Fixed header ── */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
  background: var(--color-bg, #fff);
  border-bottom: 1px solid var(--color-border, #e5e7eb);
}

.site-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.1rem;
  font-weight: 700;
  white-space: nowrap;
}

.search-bar {
  width: 220px;
  padding: 0.35rem 0.75rem;
  border: 1px solid var(--color-border, #e5e7eb);
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font-size: 0.9rem;
}

.search-bar:focus {
  outline: 2px solid var(--color-accent, #aa3bff);
  outline-offset: 1px;
}

/* ── Body row (sidebar + content) ── */
.layout-body {
  display: flex;
  margin-top: 56px; /* height of fixed header */
  min-height: calc(100svh - 56px);
}

/* ── Fixed sidebar ── */
.sidebar {
  position: fixed;
  top: 56px;
  left: 0;
  bottom: 0;
  width: 240px;
  overflow-y: auto;
  border-right: 1px solid var(--color-border, #e5e7eb);
  background: var(--color-bg, #fff);
  padding: 1rem 0;
}

.chapter-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.chapter-link {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem 1rem;
  text-decoration: none;
  color: inherit;
  font-size: 0.9rem;
  transition: background 0.15s;
}

.chapter-link:hover {
  background: color-mix(in srgb, var(--color-accent, #aa3bff) 10%, transparent);
}

.chapter-link--active {
  background: color-mix(in srgb, var(--color-accent, #aa3bff) 15%, transparent);
  font-weight: 600;
  border-right: 3px solid var(--color-accent, #aa3bff);
}

.chapter-num {
  flex-shrink: 0;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  color: var(--color-accent, #aa3bff);
  width: 1.8rem;
}

.sidebar-empty {
  padding: 1rem;
  font-size: 0.85rem;
  color: var(--color-text-muted, #888);
}

/* ── Main content area ── */
.content {
  margin-left: 240px; /* sidebar width */
  flex: 1;
  padding: 2rem;
  max-width: 860px;
}

/* ── Responsive collapse (tablet / mobile) ── */
@media (max-width: 768px) {
  .sidebar {
    display: none;
  }

  .content {
    margin-left: 0;
  }

  .search-bar {
    width: 160px;
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/Layout.css
git commit -m "feat: add Layout CSS"
```

---

## Phase 4 — Wire Up Router

### Task 6: Update App.tsx

**Files:**
- Modify: `frontend/src/App.tsx`

Current `App.tsx` uses flat routes. React Router v7's layout route pattern wraps child routes inside a parent that renders `<Outlet />`.

- [x] **Step 1: Read the current App.tsx**

Read `frontend/src/App.tsx` to confirm current route structure before editing.

- [x] **Step 2: Replace App.tsx content**

```tsx
// frontend/src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HowItWorks from "./pages/HowItWorks";

function Home() {
  return (
    <div>
      <h1>Claude Code Playbook</h1>
      <p>เลือก chapter จากแถบด้านซ้ายเพื่อเริ่มเรียนรู้</p>
    </div>
  );
}

function ChapterPlaceholder() {
  return <p style={{ color: "var(--color-text-muted, #888)" }}>เนื้อหา chapter กำลังจะมาเร็ว ๆ นี้</p>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="chapters/:id" element={<ChapterPlaceholder />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

> The parent `<Route element={<Layout />}>` has no `path`, so Layout wraps all child routes. `<Outlet />` inside Layout renders the matched child.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/App.tsx
git commit -m "feat: wire Layout into router"
```

---

## Phase 5 — Verify

### Task 7: Run the dev server and verify

- [ ] **Step 1: Start the dev server**

```bash
cd frontend && npm run dev
```

Expected: Vite prints `Local: http://localhost:5173/`

- [ ] **Step 2: Check these things in the browser**

| Check | Expected |
|-------|----------|
| Header visible | "Claude Code Playbook" title + search input at top |
| Sidebar visible | 13 chapter links, each starting with a purple chapter number |
| Active link | Current route link highlighted with accent color + right border |
| Search filters | Typing "skill" narrows sidebar to chapter 08 only |
| Clear search | Empty input restores all 13 links |
| `/how-it-works` route | HowItWorks page renders in content area, sidebar stays visible |
| `/chapters/01` route | Placeholder text renders in content area |
| Mobile (< 768px) | Sidebar hidden, content fills width |

- [ ] **Step 3: Run TypeScript check**

```bash
cd frontend && npx tsc --noEmit
```

Expected: No errors.

---

## Summary

| Phase | Tasks | Outcome |
|-------|-------|---------|
| 1 — Data | Task 1 | `chapters.ts` with 13 entries |
| 2 — Components | Tasks 2–4 | Header, Sidebar, Layout components |
| 3 — Styles | Task 5 | Fixed header + fixed sidebar + scrollable content |
| 4 — Router | Task 6 | All routes wrapped in Layout via `<Outlet />` |
| 5 — Verify | Task 7 | Dev server check + TypeScript check |
