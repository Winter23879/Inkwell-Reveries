import fs from 'node:fs';
import path from 'node:path';

const srcDir = 'C:\\Users\\prime\\Documents\\Default Project\\aathi-novel';
const files = fs
  .readdirSync(srcDir)
  .filter((f) => /^chapters-\d{2}-\d{2}\.md$/.test(f))
  .sort();

const esc = (s) => String(s).replace(/'/g, "''");

const chapters = [];
let chNum = 1;

for (const file of files) {
  const raw = fs.readFileSync(path.join(srcDir, file), 'utf8');
  const parts = raw.split(/^##\s+(.+)$/gm);
  // parts[0] is before first ##, then pairs of (heading, body)
  for (let i = 1; i < parts.length; i += 2) {
    const heading = parts[i].trim();
    const body = (parts[i + 1] || '').trim();
    const rawParagraphs = body
      .split(/\r?\n\r?\n+/)
      .map((p) => p.replace(/\r?\n/g, ' ').trim())
      .filter((p) => p && p !== '---' && !p.startsWith('# '));

    const paragraphs = rawParagraphs.map((text, idx) => ({
      type: idx === 0 ? 'opening' : 'body',
      text,
    }));

    const words = rawParagraphs.join(' ').split(/\s+/).filter(Boolean).length;
    const readMins = Math.max(1, Math.round(words / 220));
    const isPublished = chNum <= 4;

    chapters.push({
      id: `aathi-ch${String(chNum).padStart(2, '0')}`,
      story_id: 'aathi',
      chapter_number: chNum,
      title: heading,
      published_at: isPublished ? '17 Dec 2026' : null,
      author_note: '',
      paragraphs,
      word_count: words,
      read_mins: readMins,
      status: isPublished ? 'published' : 'draft',
    });
    chNum++;
  }
}

const storySql = `
INSERT INTO stories (id, slug, title, author, kind, status, language, tags, synopsis, cover_url, is_published, sort_order)
VALUES (
  'aathi',
  'aathi',
  'Aathi',
  'Winter',
  'prose',
  'Ongoing',
  'English',
  ARRAY['Horror', 'Folk Horror', 'Ongoing'],
  'A Chennai forensic pathologist returns to her Cauvery-delta village for her grandmother''s funeral with her eight-year-old daughter, and discovers that the women of her family have been feeding a drowned midwife-goddess their own daughters for three hundred years. She has seven days to break the pact before her daughter is put down the well.',
  '/assets/aathi-cover.png',
  true,
  2
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  status = EXCLUDED.status,
  tags = EXCLUDED.tags,
  synopsis = EXCLUDED.synopsis,
  cover_url = EXCLUDED.cover_url,
  is_published = EXCLUDED.is_published,
  sort_order = EXCLUDED.sort_order;
`;

fs.writeFileSync(path.resolve('scripts/aathi-story.sql'), storySql.trim() + '\n', 'utf8');

// Write chapters in batches of 2 to keep SQL statements under 40KB
for (let i = 0; i < chapters.length; i += 2) {
  const batch = chapters.slice(i, i + 2);
  const values = batch
    .map((c) => {
      const pub = c.published_at ? `'${esc(c.published_at)}'` : "''";
      const paraJson = esc(JSON.stringify(c.paragraphs));
      return `('${esc(c.id)}', 'aathi', ${c.chapter_number}, '${esc(c.title)}', ${pub}, '', '${paraJson}'::jsonb, ${c.word_count}, ${c.read_mins}, '${c.status}')`;
    })
    .join(',\n');

  const sql = `INSERT INTO chapters (id, story_id, chapter_number, title, published_at, author_note, paragraphs, word_count, read_mins, status)
VALUES
${values}
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  published_at = EXCLUDED.published_at,
  paragraphs = EXCLUDED.paragraphs,
  word_count = EXCLUDED.word_count,
  read_mins = EXCLUDED.read_mins,
  status = EXCLUDED.status;\n`;

  fs.writeFileSync(path.resolve(`scripts/aathi-batch-${i / 2 + 1}.sql`), sql, 'utf8');
}

console.log(`Generated SQL for ${chapters.length} chapters in ${Math.ceil(chapters.length / 2)} batches.`);
