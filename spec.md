# Project Spec: Claude Code Documentation Website

## What We're Building

A documentation website about Claude Code — a hands-on reference and learning companion that covers what Claude Code is, how it works, and how to use it effectively. The site is built chapter by chapter, using Claude Code itself to build it.

## Tech Stack

**Frontend**
- React 18
- Vite
- TypeScript

**Backend**
- Node.js
- Express

## Features

### Chapter List
A navigable index of all 13 chapters, showing title, topic summary, and completion status. Serves as the main entry point to the site.

### Content Pages
Each chapter has a dedicated page with structured content: concept explanation, step-by-step prompts, observations, and what was built. Content is rendered from structured data or markdown.

### Search
Full-text search across all chapter content. Allows users to find specific topics, prompts, or concepts without browsing manually. Implemented using a parallel subagent architecture (covered in Chapter 07).

### Ask Claude Widget
An embedded widget that lets users ask questions about Claude Code directly from the site. Powered by the Claude API, with context drawn from the chapter content currently in view.

## How It's Built

The site is constructed chapter by chapter, with each chapter teaching a Claude Code concept and producing a working feature:

1. Each chapter introduces one concept (MCPs, subagents, skills, hooks, etc.)
2. The learner runs provided prompts directly in Claude Code
3. Claude Code generates the corresponding feature or page
4. By Chapter 13, the full site is complete

This means the process of building the site *is* the course. Claude Code is both the subject and the tool.
