import fs from 'node:fs';
import path from 'node:path';

const srcDir = 'C:\\Users\\prime\\Documents\\Default Project\\aathi-novel';
const files = fs
  .readdirSync(srcDir)
  .filter((f) => /^chapters-\d{2}-\d{2}\.md$/.test(f))
  .sort();

const esc = (s) => String(s).replace(/'/g, "''");

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function addDaysFormatted(baseIso, days) {
  const d = new Date(`${baseIso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function isFullItalicBlock(line) {
  return line.startsWith('*') && line.endsWith('*') && line.length > 2 && !line.slice(1, -1).includes('*');
}

function isLullabyLine(line) {
  const clean = line.replace(/^\*|\*$/g, '').trim();
  return /^([‘']?Thoongu[, ]|Malligai poo vaasam|Kanne, un amma|Kavalai padaadhe)/i.test(clean);
}

const SCENE_SHIFT_RE = /^(At (?:five|four|six|seven|eight|nine|ten|eleven|twelve|two|three|half past|noon|dusk|dawn|midnight|sunup|sunset|nightfall|about \w+|the end of|the shrine|the well|Vasu’s|Muthu’s|Kumbakonam|the hospital|the station)\b|By (?:noon|dusk|dawn|evening|midnight|morning|four|five|six|eight|the time)\b|Later(?: that|,)|The (?:next|following|second|third) (?:morning|day|evening|night|afternoon)|(?:Two|Three|Four|Five|A few|Several|One) (?:hours|days|weeks|months|years) later\b|In the (?:morning|afternoon|evening),|That (?:morning|afternoon|evening|night),|Before dawn,|Just before dawn,|When (?:I stepped|we got|Thenmozhi|the sun|night fell|morning came|we reached|we arrived|I woke|she woke)\b|We (?:crossed|arrived|reached|walked back|drove back|did the third-day|ate dinner|came out)\b|After (?:twenty|ten|thirty|an hour|the funeral|midnight|dark)\b|Outside, the (?:light|rain|village|morning|sky)\b|Chennai,|Kumbakonam,|Tiruvidaimarudur,|Poongudi,|The causeway|The shrine of Aathi|The cremation ground|The goat was in|The panchayat was|Krishnan Master’s house|Sundaram came back|The water came up|The festival|Morning came|Dawn came)/;

const chapters = [];
let chNum = 1;

for (const file of files) {
  const raw = fs.readFileSync(path.join(srcDir, file), 'utf8');
  const parts = raw.split(/^##\s+(.+)$/gm);

  for (let i = 1; i < parts.length; i += 2) {
    const heading = parts[i].trim();
    const body = (parts[i + 1] || '').trim();

    const rawBlocks = body
      .split(/\r?\n\r?\n+/)
      .map((b) => b.trim())
      .filter((b) => b && b !== '---' && !b.startsWith('# '));

    const structured = [];
    let lastBreakIdx = -99;

    for (let j = 0; j < rawBlocks.length; j++) {
      const block = rawBlocks[j];

      if (block === '***' || block === '* * *') {
        if (structured.length > 0 && structured[structured.length - 1].type !== 'break') {
          structured.push({ type: 'break' });
          lastBreakIdx = structured.length - 1;
        }
        continue;
      }

      const linesInBlock = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

      if (linesInBlock.length > 1 && linesInBlock.every(isLullabyLine)) {
        const cleanStanza = linesInBlock.map((l) => l.replace(/^\*|\*$/g, '').trim()).join('\n');
        structured.push({ type: 'lyric', text: cleanStanza });
        continue;
      }

      if (linesInBlock.length === 1 && isFullItalicBlock(linesInBlock[0]) && isLullabyLine(linesInBlock[0])) {
        structured.push({ type: 'lyric', text: linesInBlock[0].slice(1, -1).trim() });
        continue;
      }

      if (linesInBlock.every(isFullItalicBlock)) {
        const innerLines = linesInBlock.map((l) => l.slice(1, -1).trim()).join('\n');
        const prev = structured[structured.length - 1];
        if (prev && prev.type === 'monologue') {
          prev.text = `${prev.text}\n\n${innerLines}`;
        } else {
          const nextBlock = rawBlocks[j + 1];
          const nextIsItalic =
            nextBlock &&
            nextBlock !== '***' &&
            nextBlock.split(/\r?\n/).every((l) => isFullItalicBlock(l.trim()));
          const isLedgerOrNote = /^\d{4}\s*[—-]|^Kuyili,|^As I HAVE|^When you speak/i.test(innerLines);
          if (nextIsItalic || isLedgerOrNote || linesInBlock.length > 1) {
            structured.push({ type: 'monologue', text: innerLines });
          } else {
            structured.push({ type: 'body', text: linesInBlock.join(' ') });
          }
        }
        continue;
      }

      const text = linesInBlock.join(' ');
      const isOpening = structured.length === 0;

      if (
        !isOpening &&
        structured.length >= 8 &&
        j < rawBlocks.length - 4 &&
        structured.length - lastBreakIdx >= 12 &&
        structured[structured.length - 1].type !== 'break' &&
        SCENE_SHIFT_RE.test(text)
      ) {
        structured.push({ type: 'break' });
        lastBreakIdx = structured.length - 1;
      }

      structured.push({
        type: isOpening ? 'opening' : 'body',
        text,
      });
    }

    const words = structured
      .filter((p) => p.text)
      .map((p) => p.text.split(/\s+/).filter(Boolean).length)
      .reduce((a, b) => a + b, 0);
    const readMins = Math.max(1, Math.ceil(words / 220));

    let status = 'draft';
    let publishedAt = '';
    if (chNum <= 4) {
      status = 'published';
      publishedAt = '17 Dec 2026';
    } else if (chNum === 5) {
      status = 'published';
      publishedAt = '18 Dec 2026';
    } else {
      status = 'draft';
      publishedAt = addDaysFormatted('2026-12-25', (chNum - 6) * 7);
    }

    chapters.push({
      id: `aathi-ch${String(chNum).padStart(2, '0')}`,
      story_id: 'aathi',
      chapter_number: chNum,
      title: heading,
      published_at: publishedAt,
      author_note: '',
      paragraphs: structured,
      word_count: words,
      read_mins: readMins,
      status,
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
  'novel',
  'Ongoing',
  'English',
  ARRAY['Horror', 'Folk Horror', 'Ongoing'],
  'A Chennai forensic pathologist returns to her Cauvery-delta village for her grandmother''s funeral with her eight-year-old daughter, and discovers that the women of her family have been feeding a drowned midwife-goddess their own daughters for three hundred years. She has seven days to break the pact before her daughter is put down the well.',
  '/assets/aathi-cover.jpg',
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

for (let i = 0; i < chapters.length; i += 2) {
  const batch = chapters.slice(i, i + 2);
  const values = batch
    .map((c) => {
      const pub = `'${esc(c.published_at)}'`;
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

const breaksTotal = chapters.reduce((s, c) => s + c.paragraphs.filter((p) => p.type === 'break').length, 0);
const monoTotal = chapters.reduce((s, c) => s + c.paragraphs.filter((p) => p.type === 'monologue').length, 0);
const lyricTotal = chapters.reduce((s, c) => s + c.paragraphs.filter((p) => p.type === 'lyric').length, 0);
console.log(`Generated ${chapters.length} chapters (${breaksTotal} scene breaks, ${monoTotal} letter/ledger blocks, ${lyricTotal} lyric stanzas) in ${Math.ceil(chapters.length / 2)} batches.`);
