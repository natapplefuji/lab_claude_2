---
name: changelog
description: >
  Generates a formatted CHANGELOG.md from recent git commits. Use this skill
  whenever the user types /changelog, asks to "update the changelog", "generate
  a changelog", "document recent changes", or "what changed recently". The skill
  reads the last 20 commits, groups them by type (Features, Fixes, Refactoring,
  Other), and prepends a new dated section to CHANGELOG.md in the project root.
  Invoke proactively when the user asks about documenting or summarizing changes.
---

# Changelog Skill

Generate a clean, well-organized changelog from the project's git history and
write it to `CHANGELOG.md` in the project root.

## What to do

1. **Read the git log** — get the last 20 commits with hash, date, and subject:
   ```
   git log --oneline --format="%h|%ad|%s" --date=short -20
   ```
   Each line looks like: `39d1e41|2026-05-09|feat: update settings and add chapter content`

2. **Group commits by type** — parse the conventional commit prefix from the subject:
   - `feat:` or `feat(...):`  → **Features**
   - `fix:` or `fix(...):`    → **Fixes**
   - `refactor:` or `refactor(...):` → **Refactoring**
   - Everything else (`chore:`, `docs:`, `test:`, `style:`, `build:`, or no prefix) → **Other**

   Strip the prefix when writing the bullet. Use the commit message body, not the raw `feat: ...` label.

3. **Determine the date** — use the date of the most recent commit in the batch
   as the section heading (not today's date, since the user may run this days after committing).

4. **Format the section** using this structure:

   ```markdown
   ## [YYYY-MM-DD]

   ### Features
   - wire ChapterPage into routing with full slug paths
   - add GET /api/chapters/:slug/content endpoint

   ### Fixes
   - type route params to resolve slug string | string[] error
   - remove stray slash from chapter 12 title

   ### Refactoring
   - extract CHAPTERS_DIR constant for clarity

   ### Other
   - add project settings configuration
   ```

   Omit any section that has no commits (e.g., skip `### Refactoring` if there are none).

5. **Write to CHANGELOG.md** — check whether the file already exists:
   - If it **does not exist**: create it with a top-level `# Changelog` heading followed by the new section.
   - If it **already exists**: prepend the new section directly below the `# Changelog` heading (or at the very top if there is no heading), keeping all existing content intact below it.

## Conventions for this project

- UI-facing text in this project is in Thai, but the changelog itself should be in English (it's a developer artifact, not user-facing).
- Commit messages are already in English, so no translation is needed.
- Keep bullet points concise — the commit subject line is usually good as-is, but feel free to lightly clean up awkward phrasing.

## When you're done

Tell the user what you added: how many commits were included, which sections appeared, and where the file was saved. If CHANGELOG.md already existed and you prepended to it, mention that the previous entries are still there below.
