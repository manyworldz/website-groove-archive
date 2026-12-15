import catalogue from './pressings.json';
import type { Row } from './types';

const papers = [
  ['#ff6742','#381113'], ['#b29aff','#211344'], ['#ffcb51','#262012'],
  ['#a4d5ec','#15214a'], ['#f794b8','#431330'], ['#ddea64','#13342a'],
  ['#154937','#e7fa9a'], ['#393895','#fff1ce'], ['#29262c','#ffdaae'],
];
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
  const object = print?.object ?? (seed % 41 + 1);
  return {
    artist, details, number,
    caption: print?.caption || details || 'The Groove Archive',
    code: print?.code.match(/^\d{4}$/)?.[0] || title.match(/\b(?:19|20)\d{2}\b/)?.[0] || 'DJ SET',
    paper: papers[print?.colour ?? ((seed >>> 8) % papers.length)],
    image: '/celestial/H' + String(object).padStart(3, '0') + '.webp',
    cover: covers[id],
  };
}

export type Print = ReturnType<typeof sleeveFor>;
