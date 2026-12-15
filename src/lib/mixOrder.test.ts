import { expect, it } from 'vitest';
import { orderByMix } from './mixOrder';
import type { Row } from './types';

it('prioritises exact colours, then neighbours, preserving ties and the All order', () => {
  const rows: Row[] = [
    { set: 'unclassified' },
    { set: 'far', mood: 'Dark', intensity: 'Driving' },
    { set: 'first', mood: 'Neutral', intensity: 'Laid-back' },
    { set: 'exact', mood: 'Bright', intensity: 'Laid-back' },
    { set: 'second', mood: 'Bright', intensity: 'Steady' },
  ];
  const sorted = orderByMix(rows, { mood: 'Bright', intensity: 'Laid-back' });
  expect(sorted.map(row => row.set)).toEqual(['exact', 'first', 'second', 'far', 'unclassified']);
  expect(orderByMix(rows, null)).toBe(rows);
  expect(rows[0].set).toBe('unclassified');
});
