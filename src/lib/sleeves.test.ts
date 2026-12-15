import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import catalogue from './pressings.json';
import { sleeveFor } from './sleeves';
import { intensities, moods } from './types';

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

describe('record sleeves', () => {
  it('keeps missing date markers off sleeves and preserves partial dates', () => {
    for (const [id, entry] of Object.entries(catalogue)) {
      const print = sleeveFor({ id, set: 'Example', mood: 'Bright', intensity: 'Steady' });
      expect(print.moodDrive).toBe('Bright / Steady');
      expect(print.date).toBe(entry.date === '9999' ? '' : entry.date);
      expect(print.caption).toBeTruthy();
      expect(print.artist).toBeTruthy();
    }
  });

  it('darkens each step in mood and drive while keeping type legible', () => {
    const colours = new Set<string>();
    const matrix = [...moods].reverse().map(mood => intensities.map(intensity => {
      const [paper, ink] = sleeveFor({ set: 'Example', mood, intensity }).paper;
      colours.add(paper);
      const a = luminance(paper), b = luminance(ink);
      expect((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toBeGreaterThanOrEqual(4.5);
      return a;
    }));
    expect(colours.size).toBe(9);
    matrix.forEach((row, i) => row.forEach((value, j) => {
      if (i) expect(value).toBeLessThan(matrix[i - 1][j]);
      if (j) expect(value).toBeLessThan(row[j - 1]);
    }));
  });

  it('keeps the same artwork across providers and metadata changes', () => {
    const id = Object.keys(catalogue)[0];
    const a = sleeveFor({ id, set: 'Folamour', youtube: 'https://youtu.be/example' });
    const b = sleeveFor({ id, set: 'Folamour | FLY Open Air', soundcloud: 'https://soundcloud.com/example/set' });
    expect(a.image).toBe(b.image);
    expect(a.number).toBe(b.number);
    expect(b.details).toBe('FLY Open Air');
  });

  it('does not borrow artwork for an unregistered set ID', () => {
    expect(sleeveFor({ id: 'new-set', set: 'Example' }).image).toBeNull();
  });

  it('reserves one illustration per recording regardless of sleeve colour', () => {
    const assigned = new Set<string>();
    const files = readdirSync('public/celestial').filter(file => file.endsWith('.webp'));
    for (const [id, entry] of Object.entries(catalogue)) {
      const file = entry.object + '.webp';
      const print = sleeveFor({ id, set: 'Set' });
      expect(files).toContain(file);
      expect(print.image).toBe('/celestial/' + file);
      expect(assigned, id).not.toContain(file);
      assigned.add(file);
    }
    const hashes = files.map(file => createHash('sha256')
      .update(readFileSync('public/celestial/' + file)).digest('hex'));
    expect(new Set(hashes).size).toBe(files.length);
  });
});
