import { Router } from 'express'
import fs from 'fs'
import path from 'path'

const router = Router()

const CHAPTERS_DIR = path.join(__dirname, '../../../chapters')

interface Chapter {
  id: number
  slug: string
  title: string
  description: string
  learn: string[]
}

function parseChapter(slug: string): Chapter | null {
  const readmePath = path.join(CHAPTERS_DIR, slug, 'README.md')
  if (!fs.existsSync(readmePath)) return null

  const lines = fs.readFileSync(readmePath, 'utf-8').split('\n')

  const titleMatch = lines[0]?.match(/^# Chapter (\d+): (.+)/)
  if (!titleMatch) return null

  const id = parseInt(titleMatch[1], 10)
  const title = titleMatch[2].trim()

  let description = ''
  let inOverview = false
  for (const line of lines) {
    if (line.trim() === '## Overview') { inOverview = true; continue }
    if (inOverview && line.startsWith('##')) break
    if (inOverview && line.trim() && !line.startsWith('**')) {
      description = line.trim()
      break
    }
  }

  const learn: string[] = []
  let inLearn = false
  for (const line of lines) {
    if (line.includes('เมื่อจบ chapter นี้คุณจะได้:')) { inLearn = true; continue }
    if (inLearn) {
      if (line.startsWith('- ')) {
        learn.push(line.slice(2).replace(/`([^`]+)`/g, '$1').trim())
      } else if (line.trim() && !line.startsWith('-')) {
        if (learn.length > 0) break
      }
    }
  }

  return { id, slug, title, description, learn }
}

router.get('/', (_req, res) => {
  const entries = fs.readdirSync(CHAPTERS_DIR, { withFileTypes: true })

  const chapters = entries
    .filter(e => e.isDirectory() && /^\d{2}-/.test(e.name))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(e => parseChapter(e.name))
    .filter((ch): ch is Chapter => ch !== null)

  res.json(chapters)
})

router.get('/:slug/content', (req, res) => {
  const { slug } = req.params

  if (!/^\d{2}-[a-z0-9-]+$/.test(slug)) {
    return res.status(400).json({ error: 'Invalid slug' })
  }

  const readmePath = path.join(CHAPTERS_DIR, slug, 'README.md')

  if (!fs.existsSync(readmePath)) {
    return res.status(404).json({ error: 'Chapter not found' })
  }

  const content = fs.readFileSync(readmePath, 'utf-8')
  res.json({ content })
})

export default router
