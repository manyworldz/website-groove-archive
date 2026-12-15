import catalogue from './pressings.json';
import { intensities, type Row } from './types';

export const papers = [
  // OKLCH from Bright / Laid-back (L 95%, hue 107°).
  // Right: −12 lightness points, −39°. Down: −27 points, +110°.
  // Use 88% of available sRGB chroma, tapering to 14% for black.
  ['#fdf652','#343014'], ['#f9b972','#341b0b'], ['#f57565','#381113'],
  ['#34a8c3','#082230'], ['#278674','#020605'], ['#296216','#fffbe4'],
  ['#761878','#ffe9fd'], ['#2d0f6d','#fff1ce'], ['#0d1012','#ffdaae'],
];
export const firstPaper = { Bright: 0, Neutral: 3, Dark: 6 };
const pressings: Record<string, (typeof catalogue)[keyof typeof catalogue]> = catalogue;

// Optional finished, square covers keyed by set ID. Both providers use the same print.
const covers: Record<string, string> = {};

function hash(value: string) {
  let n = 2166136261;
  for (const c of value) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return n >>> 0;
}

export function sleeveFor(row: Row) {
  const title = row.set.trim();
  const id = row.id ?? title;
  const print = pressings[id];
  const seed = hash(id);
  const [event, guest] = title.split(/ with | - /i);
  const [lead, ...rest] = title.split(/ \| | @ | at /i);
  const artist = print?.artist ?? (guest || lead);
  const offset = title.toLowerCase().indexOf(artist.toLowerCase());
  const details = print && offset >= 0
    ? (title.slice(0, offset) + title.slice(offset + artist.length)).replace(/^[\s|@:-]+|[\s|@:-]+$/g, '')
    : print?.caption ?? (guest ? event : rest.join(' · '));
  const number = print?.number ?? String(217 + seed % 9783);
  // Only fixtures and festival posters lack a set ID. A new database row
  // awaiting its catalogue entry must never borrow a recording's artwork.
  const object = print?.object ?? (row.id ? null :
    (seed % 200 < 100 ? 'H' : 'W') + String(seed % 100 + 1).padStart(3, '0'));
  const colour = row.mood && row.intensity
    ? firstPaper[row.mood] + intensities.indexOf(row.intensity)
    : print?.colour ?? ((seed >>> 8) % papers.length);
  return {
    artist, details, number,
    moodDrive: [row.mood, row.intensity].filter(Boolean).join(' / '),
    caption: print?.caption ?? details.replace(/\s*\b(?:19|20)\d{2}$/, '').trim(),
    date: print?.date === '9999' ? '' : print?.date ?? title.match(/\b(?:19|20)\d{2}\b/)?.[0] ?? '',
    paper: papers[colour],
    image: object ? '/celestial/' + object + '.webp' : null,
    cover: covers[id],
  };
}

export type Print = ReturnType<typeof sleeveFor>;
