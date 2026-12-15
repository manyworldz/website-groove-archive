import { readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

// No arguments lists the reserve. A JSON array previews a batch.
// Only --apply writes the local catalogue, never the sets table.
const catalogue = new URL('../src/lib/pressings.json', import.meta.url);
const original = readFileSync(catalogue, 'utf8');
const prints = JSON.parse(original);
const used = new Set(Object.values(prints).map(p => p.object));
const available = new Set(readdirSync(new URL('../public/celestial/', import.meta.url))
  .filter(name => /^[A-Z]\d{3}\.webp$/.test(name))
  .map(name => name.slice(0, -5))
  .filter(id => !used.has(id))
  .sort());
const [file, flag, ...extra] = process.argv.slice(2);
if (!file) {
  console.log(JSON.stringify({ remaining: available.size, available: [...available] }));
  process.exit(0);
}
if ((flag && flag !== '--apply') || extra.length) throw Error('Usage: node scripts/sleeve-intake.mjs [batch.json [--apply]]');
const batch = JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
if (!Array.isArray(batch) || !batch.length) throw Error('Expected a non-empty array of sleeves');
let number = Math.max(0, ...Object.values(prints).map(p => Number(p.number)));
const proposal = [];
for (const row of batch) {
  const { id, artist, caption, date, dateSource, mood, intensity, object } = row;
  const y = ['Bright', 'Neutral', 'Dark'].indexOf(mood);
  const x = ['Laid-back', 'Steady', 'Driving'].indexOf(intensity);
  if (x < 0 || y < 0) throw Error('Unknown mood or intensity');
  if (![artist, caption, date].every(s => typeof s === 'string' && s.trim())) {
    throw Error('Supply artist, caption and date. Use "9999" for unknown dates.');
  }
  if (!available.delete(object)) throw Error('Missing or already assigned artwork: ' + object);
  if (id || flag) {
    if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/.test(id)) throw Error('Expected a verified set UUID');
    if (Object.hasOwn(prints, id)) throw Error('Set already has a sleeve: ' + id);
  }
  const print = {
    number: String(++number).padStart(3, '0'), artist, caption, date,
    ...(dateSource ? { dateSource } : {}), colour: y * 3 + x, object,
  };
  if (id) prints[id] = print;
  proposal.push({ id, ...print });
}
if (flag === '--apply') {
  if (readFileSync(catalogue, 'utf8') !== original) throw Error('Catalogue changed. Review the batch again.');
  const temp = new URL('./pressings-' + randomUUID() + '.tmp', catalogue);
  writeFileSync(temp, JSON.stringify(prints, null, 2) + '\n', { flag: 'wx' });
  renameSync(temp, catalogue);
}
console.log(JSON.stringify({ applied: flag === '--apply', proposal, remaining: available.size }, null, 2));
