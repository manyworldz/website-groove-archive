import { describe, expect, it } from 'vitest';
import { buildGenreOptions, defaultFilters, filterSets, searchSets } from './setFilters';
import type { Row } from './types';

const rows: Row[] = [
  { set: 'Crossover', classification: 'Techno', secondaryGenre: 'House', mood: 'Bright', intensity: 'Steady' },
  { set: 'Main', classification: 'House', secondaryGenre: 'Disco House', mood: 'Bright', intensity: 'Steady' },
  { set: 'Neutral one', classification: 'House', mood: 'Neutral', intensity: 'Steady' },
  { set: 'Faster', classification: 'House', mood: 'Bright', intensity: 'Driving' },
  { set: 'No metadata' },
];

describe('set filters', () => {
  it('orders primary matches first and includes each crossover once', () => {
    const filters = { genre: 'House', mood: 'Bright', intensity: 'Steady' } as const;
    expect(filterSets(rows, filters)).toEqual([rows[1], rows[0]]);
    const duplicate = { ...rows[1], secondaryGenre: ' HOUSE ' };
    expect(filterSets([duplicate], filters)).toEqual([duplicate]);
  });

  it('uses the available labels from either genre including secondary-only options', () => {
    expect(buildGenreOptions(rows)).toEqual(['All', 'Disco House', 'House', 'Techno', 'Unclassified']);
    expect(filterSets(rows, { ...defaultFilters, genre: 'Disco House' })).toEqual([rows[1]]);
  });

  it('distinguishes Neutral from All and preserves the original ordering without a genre', () => {
    expect(filterSets(rows, defaultFilters)).toEqual(rows);
    expect(filterSets(rows, { ...defaultFilters, mood: 'Neutral' })).toEqual([rows[2]]);
    expect(filterSets(rows, { ...defaultFilters, mood: 'Dark' })).toEqual([]);
  });

  it('searches names, secondary genres and both scales together', () => {
    expect(searchSets(rows, ' STEADY  crossover house bright ')).toEqual([rows[0]]);
    expect(searchSets(rows, '   ')).toEqual(rows);
  });
});
