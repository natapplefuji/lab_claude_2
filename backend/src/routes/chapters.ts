import { Router, Request, Response } from 'express';
import { readFile } from 'fs/promises';
import path from 'path';

const router = Router();

const SLUG_RE = /^[a-z0-9-]+$/;

router.get('/:slug/content', async (req: Request, res: Response) => {
  const { slug } = req.params;

  if (!SLUG_RE.test(slug)) {
    res.status(400).json({ error: 'Invalid slug' });
    return;
  }

  const filePath = path.join(
    __dirname,
    '..',
    '..',
    '..',
    'chapters',
    slug,
    'README.md'
  );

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
