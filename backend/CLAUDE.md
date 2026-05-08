# Backend — Claude Code Playbook Docs Site

Node.js + Express + TypeScript backend for the Claude Code Playbook documentation site.

## Dev Commands

```bash
npx ts-node src/index.ts   # start dev server (port 3001)
npx tsc                    # compile TypeScript to dist/
```

## Key Folders

- `src/routes/` — route handlers, one file per resource

## Conventions

- English for all code and comments
- Strict TypeScript (`strict: true` in tsconfig)
- No `any` types — define proper interfaces/types
