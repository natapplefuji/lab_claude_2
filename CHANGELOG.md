# Changelog

## [2026-05-09]

### Features
- update settings and add chapter content implementation plan
- wire ChapterPage into routing with full slug paths
- add ChapterPage component with markdown rendering
- install marked for markdown rendering
- add GET /api/chapters/:slug/content endpoint
- implement layout structure with header, sidebar, and routing for chapters
- update implementation tasks and homepage verification steps in README
- enhance settings and README for layout implementation plan
- add HowItWorks page with context, limits, and settings overview
- add chapter 2 content
- add all 13 chapter READMEs
- update root README for 13-chapter structure

### Fixes
- type route params to resolve slug string | string[] error
- remove stray slash from chapter 12 title
- differentiate ENOENT from other filesystem errors in chapter route
- correct chapter reference in ch03, prevent source file overwrite in ch11

### Refactoring
- extract CHAPTERS_DIR constant for clarity
- update README files for clarity and consistency across chapters
- remove old chapters, scaffold 13 new chapter folders

### Other
- add project settings configuration
