# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this directory.

## What This Is

React + Vite + TypeScript frontend for the Claude Code Playbook docs site.

## Commands

```bash
npm run dev      # dev server on port 5173
npm run build    # production build
npm run preview  # preview production build
```

## Key Folders

- `src/pages/` — page-level components (one per route)
- `src/components/` — reusable UI components

## Conventions

- Thai for UI-facing text, English for all code and comments
- Routing via `react-router-dom` (`BrowserRouter` in `App.tsx`)
