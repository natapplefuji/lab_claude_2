# References Page — Design Spec

**Date:** 2026-05-09  
**Branch:** learn-chapter-6-start

---

## Goal

Add a `/references` route to the docs site that lists official Claude Code documentation sections, grouped by topic. Learners can use it as a quick lookup while following the playbook.

---

## Affected Files

| File | Change |
|---|---|
| `frontend/src/pages/References.tsx` | New page component |
| `frontend/src/App.tsx` | Add `<Route path="references" …/>` |
| `frontend/src/components/Sidebar.tsx` | Add static footer with References NavLink |

---

## References.tsx

Follows the `HowItWorks.tsx` pattern exactly:
- `<main style={{ padding: '48px 32px', textAlign: 'left', maxWidth: 760 }}>` wrapper
- Thai section headings (`<h2>`)
- One `<section>` per topic group
- Each link is `<a href="…" target="_blank" rel="noopener noreferrer">` pointing to `code.claude.com/docs/`
- Short Thai description (one line) below each link

### Content groups

| Section heading | Links |
|---|---|
| เริ่มต้นใช้งาน | Overview, Quickstart |
| ฟีเจอร์หลัก | Hooks, Memory, Settings, Slash Commands |
| การเชื่อมต่อ | MCP, IDE integrations (VS Code, JetBrains) |
| ขั้นสูง | Agent SDK, Common Workflows, Costs |

Link style: `color: var(--accent)`, no underline, font-weight 500. Description line: `color: var(--text)`, font-size slightly smaller.

---

## Sidebar.tsx

After the closing `</ul>` (and the empty-state `<p>`), add:

```tsx
<div className="sidebar-footer">
  <NavLink to="/references" className={…}>อ้างอิง</NavLink>
</div>
```

Uses the same `chapter-link` / `chapter-link--active` class pattern as chapter items. No number badge. A thin top border (`border-top: 1px solid var(--border)`) visually separates it from the chapter list.

---

## App.tsx

Inside the existing Layout `<Route>`:

```tsx
import References from "./pages/References";
// …
<Route path="references" element={<References />} />
```

---

## Out of Scope

- No backend changes
- No search indexing of reference links
- No fetching of live docs — all links are static hardcoded URLs
