import { Router, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';

const router = Router();

const CHAPTERS_DIR = path.resolve(__dirname, '..', '..', '..', 'chapters');

interface SearchResult {
  chapterId: string;
  chapterTitle: string;
  excerpt: string;
  matchLine: number;
}

function extractTitle(lines: string[]): string {
  for (const line of lines) {
    const match = line.match(/^#\s+(.+)/);
    if (match) return match[1].trim();
  }
  return '';
}

router.get('/', (req: Request, res: Response) => {
  const q = typeof req.query['q'] === 'string' ? req.query['q'].trim() : '';

  if (!q) {
    res.json([]);
    return;
  }

  const results: SearchResult[] = [];
  const queryLower = q.toLowerCase();

  let chapterDirs: string[];
  try {
    chapterDirs = fs
      .readdirSync(CHAPTERS_DIR, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
  } catch {
    res.status(500).json({ error: 'Could not read chapters directory' });
    return;
  }

  for (const chapterId of chapterDirs) {
    if (results.length >= 10) break;

    const readmePath = path.join(CHAPTERS_DIR, chapterId, 'README.md');

    let content: string;
    try {
      content = fs.readFileSync(readmePath, 'utf-8');
    } catch {
      continue;
    }

    const lines = content.split('\n');
    const chapterTitle = extractTitle(lines);

    for (let i = 0; i < lines.length; i++) {
      if (results.length >= 10) break;

      if (lines[i].toLowerCase().includes(queryLower)) {
        results.push({
          chapterId,
          chapterTitle,
          excerpt: lines[i].trim().slice(0, 200),
          matchLine: i + 1,
        });
      }
    }
  }

  res.json(results);
});

export default router;
