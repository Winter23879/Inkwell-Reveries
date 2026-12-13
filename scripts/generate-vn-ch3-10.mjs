import fs from 'node:fs';
import path from 'node:path';

const docsDir = path.resolve('docs');
const targetFile = path.resolve('src/data/storyChapters.js');

const files = fs
  .readdirSync(docsDir)
  .filter((f) => /^blueprints-ch(0[3-9]|10)-.*\.md$/.test(f))
  .sort();

const BG_MAP = {
  'hospital corridor': 'hospital_corridor',
  'hospital_corridor': 'hospital_corridor',
  'cremation ground': 'cremation_ground',
  'cremation_ground': 'cremation_ground',
  'kitchen': 'kitchen',
  'bank office': 'bank_office',
  'bank_office': 'bank_office',
  'bedroom': 'bedroom',
  'studio': 'studio',
  'cafeteria': 'cafeteria',
  'icu': 'icu',
  'print shop': 'print_shop',
  'print_shop': 'print_shop',
  'police station': 'police_station',
  'police_station': 'police_station',
  'municipal office': 'municipal_office',
  'municipal_office': 'municipal_office',
  'site plot': 'site_plot',
  'site_plot': 'site_plot',
};

const SPEAKER_MAP = {
  SAMEKSHA: 'maya',
  MAYA: 'maya',
  SID: 'leo',
  SIDDHARTH: 'leo',
  LEO: 'leo',
  SUNITA: 'mom',
  MOM: 'mom',
  DEEPAK: 'raj',
  DAD: 'raj',
  RAJ: 'raj',
  PRIYA: 'priya',
  AARAV: 'aarav',
  VERMA: 'verma',
  'PROF. VERMA': 'verma',
  KABIR: 'kabir',
  'DR. KABIR': 'kabir',
  KULKARNI: 'kulkarni',
  'MRS. KULKARNI': 'kulkarni',
  BATRA: 'batra',
  'MR. BATRA': 'batra',
  MENON: 'menon',
  'DR. MENON': 'menon',
};

function inferExpression(text) {
  const t = text.toLowerCase();
  if (/(smile|smiled|laugh|warm|grin|chuckle)/.test(t)) return 'smiling';
  if (/(cry|tears|sob|ash|funeral|cremat|died|dead|gone)/.test(t)) return 'sad';
  if (/(shock|gasp|freeze|froze|stare|sudden|crash)/.test(t)) return 'shocked';
  if (/(worr|anxious|nervous|afraid|scared|tight|trembl)/.test(t)) return 'worried';
  if (/(stern|firm|strict|quietly|serious|insist)/.test(t)) return 'serious';
  return 'calm';
}

function mapBg(raw) {
  const key = raw.trim().toLowerCase();
  if (BG_MAP[key]) return BG_MAP[key];
  for (const [k, v] of Object.entries(BG_MAP)) {
    if (key.includes(k)) return v;
  }
  return 'hospital_corridor';
}

const chapters = files.map((file) => {
  const content = fs.readFileSync(path.join(docsDir, file), 'utf8');
  const numMatch = file.match(/^blueprints-ch(\d+)-/);
  const chNum = Number(numMatch[1]);
  const chNumStr = String(chNum).padStart(2, '0');
  const subtitleMatch = content.match(/^##\s+(.+)$/m);
  const subtitle = subtitleMatch ? subtitleMatch[1].trim() : `Chapter ${chNum}`;

  const weatherMatch = content.match(/\*\*Weather:\s*([^.*]+)/i);
  const defaultWeather = weatherMatch && /rain/i.test(weatherMatch[1]) ? 'rain' : 'none';

  const lines = [];
  const beatRegex = /\*\*\d+\.\d+\*\*\s*—\s*\*([^*]+)\*\s*\r?\n([\s\S]*?)(?=\r?\n\*\*\d+\.\d+\*\*|\r?\n###|\r?\n---|$)/g;
  let match;
  let idx = 1;

  while ((match = beatRegex.exec(content)) !== null) {
    const bg = mapBg(match[1]);
    const bodyLines = match[2]
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    for (const rawLine of bodyLines) {
      const dlgMatch = rawLine.match(/^([A-Z][A-Z.\s]+?):\s*"(.+)"$/);
      let speaker = null;
      let text = rawLine;
      const stageChars = [];

      if (dlgMatch) {
        const spKey = dlgMatch[1].trim().toUpperCase();
        const mapped = SPEAKER_MAP[spKey];
        const expr = inferExpression(dlgMatch[2]);
        if (mapped) {
          speaker = mapped;
          text = dlgMatch[2];
          stageChars.push({
            charId: mapped,
            expression: expr,
            position: mapped === 'maya' ? 'left' : 'right',
          });
          if (mapped !== 'maya') {
            stageChars.unshift({ charId: 'maya', expression: 'calm', position: 'left' });
          }
        } else {
          speaker = null;
          text = `${dlgMatch[1].trim()}: "${dlgMatch[2]}"`;
          stageChars.push({ charId: 'maya', expression: 'calm', position: 'left' });
        }
      } else {
        if (/\bsameeksha\b/i.test(rawLine)) {
          stageChars.push({ charId: 'maya', expression: inferExpression(rawLine), position: 'left' });
        }
      }

      lines.push({
        id: `c${idx++}`,
        bg,
        weather: defaultWeather,
        bgm: 'auto',
        speaker,
        stageChars,
        text,
      });
    }
  }

  return {
    id: `ch${chNum}`,
    number: chNumStr,
    title: `Chapter ${chNum}`,
    subtitle,
    publishedAt: '14 Dec 2026',
    lines,
  };
});

let src = fs.readFileSync(targetFile, 'utf8');
const endMarker = '\n];\n';
const lastIdx = src.lastIndexOf(endMarker);
if (lastIdx === -1) {
  throw new Error('Could not find closing ]; in src/data/storyChapters.js');
}

const serialized = chapters
  .map((ch) => `  ${JSON.stringify(ch, null, 2).replace(/\n/g, '\n  ')}`)
  .join(',\n');

src = `${src.slice(0, lastIdx)},\n${serialized}${src.slice(lastIdx)}`;
fs.writeFileSync(targetFile, src, 'utf8');
console.log(`Added ${chapters.length} chapters (${chapters.map((c) => c.id).join(', ')}) to storyChapters.js`);
