import { Router, Request, Response } from 'express';
import { readFile } from 'fs/promises';
import path from 'path';

const router = Router();

const SLUG_RE = /^[a-z0-9-]+$/;

// backend/src/routes/ → backend/src/ → backend/ → repo root → chapters/
const CHAPTERS_DIR = path.join(__dirname, '..', '..', '..', 'chapters');

router.get('/:slug/content', async (req: Request<{ slug: string }>, res: Response) => {
  const { slug } = req.params;

  if (!SLUG_RE.test(slug)) {
    res.status(400).json({ error: 'Invalid slug' });
    return;
  }

  const filePath = path.join(CHAPTERS_DIR, slug, 'README.md');

  try {
    const content = await readFile(filePath, 'utf-8');
    res.json({ content });
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === 'ENOENT') {
      res.status(404).json({ error: 'Chapter not found' });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

export default router;
