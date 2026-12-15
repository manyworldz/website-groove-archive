import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import catalogue from './pressings.json';
import { sleeveFor } from './sleeves';

describe('record sleeves', () => {
  it('keeps the same artwork across providers and metadata changes', () => {
    const id = Object.keys(catalogue)[0];
    const a = sleeveFor({ id, set: 'Folamour', youtube: 'https://youtu.be/example' });
    const b = sleeveFor({ id, set: 'Folamour | FLY Open Air', soundcloud: 'https://soundcloud.com/example/set' });
    expect(a.image).toBe(b.image);
    expect(a.number).toBe(b.number);
    expect(b.details).toBe('FLY Open Air');
  });

  it('gives each catalogued recording a distinct paper and object combination', () => {
    const designs = new Set<string>();
    for (const id of Object.keys(catalogue)) {
      const print = sleeveFor({ id, set: 'Set' });
      expect(existsSync('public' + print.image)).toBe(true);
      designs.add(print.paper[0] + print.image);
    }
    expect(designs.size).toBe(Object.keys(catalogue).length);
  });
});
