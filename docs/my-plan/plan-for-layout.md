# Main Layout Plan — Claude Code Docs Site

## Context

The docs site frontend (`frontend/`) currently has minimal routing: two routes (`/` and `/how-it-works`) with no shared layout wrapper and an empty `components/` directory. The goal is to build the main layout shell — a fixed sidebar with chapter navigation, a header with a search bar, and a main content area — so all pages share a consistent structure.

---

## Design

**Approach:** `Layout.tsx` owns chapter data (fetched from `GET /api/chapters`) and `searchQuery` state. It passes filtered chapters to `Sidebar` and search props to `Header`. react-router-dom v7's nested route `<Outlet />` pattern wraps all existing routes so every page shares the shell.

**Visual structure:**
```
┌─────────────────────────────────────┐
│ Header (fixed, full width, 60px)    │
├──────────┬──────────────────────────┤
│ Sidebar  │  Main content (<Outlet>) │
│ (fixed,  │                          │
│ 240px)   │                          │
└──────────┴──────────────────────────┘
```

**Shared type:**
```ts
interface Chapter {
  id: number
  title: string
  description?: string
}
```

---

## Files

### Create
| File | Purpose |
|------|---------|
| `frontend/src/components/Header.tsx` | Fixed top bar: site title + controlled search input |
| `frontend/src/components/Sidebar.tsx` | Fixed left panel: NavLinks from filtered chapter list |
| `frontend/src/components/Layout.tsx` | Shell: fetches chapters, holds state, renders Header + Sidebar + Outlet |
| `frontend/src/pages/ChapterDetail.tsx` | Placeholder page for `/chapters/:id` route |

### Modify
| File | Change |
|------|--------|
| `frontend/src/App.tsx` | Wrap routes in nested `<Layout />` parent route; add `/chapters/:id` route |

---

## Implementation Steps

### Step 1 — Create `Header.tsx`
- Props: `searchQuery: string`, `onSearchChange: (value: string) => void`
- Renders a `<header>` with:
  - Site title: "Claude Code Docs"
  - `<input type="text" placeholder="ค้นหาบท..." value={searchQuery} onChange={...} />`
- CSS: `position: fixed; top: 0; left: 0; width: 100%; height: 60px; z-index: 100`

### Step 2 — Create `Sidebar.tsx`
- Props: `chapters: Chapter[]` (already filtered by parent)
- Renders a `<nav>` with `chapters.map(ch => <NavLink to={`/chapters/${ch.id}`}>{ch.title}</NavLink>)`
- NavLink gets an `active` class automatically via react-router-dom
- CSS: `position: fixed; top: 60px; left: 0; width: 240px; height: calc(100vh - 60px); overflow-y: auto`

### Step 3 — Create `Layout.tsx`
- `useEffect` on mount: fetch `GET http://localhost:3001/api/chapters`, store in `chapters` state
- `searchQuery` state (string, default `""`)
- `filteredChapters` = chapters filtered by case-insensitive match on `title`
- Renders:
  ```tsx
  <>
    <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
    <Sidebar chapters={filteredChapters} />
    <main style={{ marginTop: 60, marginLeft: 240, padding: 24 }}>
      <Outlet />
    </main>
  </>
  ```

### Step 4 — Create `ChapterDetail.tsx` (placeholder)
- Reads `id` from `useParams()`
- Renders a simple `<h1>บทที่ {id}</h1>` placeholder

### Step 5 — Update `App.tsx`
- Add a parent route with `element={<Layout />}` wrapping all existing routes
- Add `/chapters/:id` route pointing to `ChapterDetail`
- Pattern (react-router-dom v7):
  ```tsx
  <Route element={<Layout />}>
    <Route path="/" element={<HomePage />} />
    <Route path="/how-it-works" element={<HowItWorks />} />
    <Route path="/chapters/:id" element={<ChapterDetail />} />
  </Route>
  ```

---

## Verification

1. Run `cd frontend && npm run dev` — dev server starts on port 5173
2. Visit `http://localhost:5173` — header bar visible at top, sidebar visible on left
3. Type in search bar — sidebar chapter list filters in real-time
4. Click a chapter link — URL changes to `/chapters/:id`, ChapterDetail placeholder renders
5. Navigate to `/how-it-works` — layout shell (header + sidebar) persists, only content area changes
6. Check that existing `/how-it-works` content still renders correctly inside the new layout
