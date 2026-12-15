import type { Row } from './types';
import { firstPaper } from './sleeves';
import { intensities } from './types';

export type Mix = {
  mood: NonNullable<Row['mood']>;
  intensity: NonNullable<Row['intensity']>;
};

// Preserve the original order within each distance, including unclassified sets.
export function mixDistance(row: Row, mix: Mix) {
  if (!row.mood || !row.intensity) return Infinity;
  return Math.abs(firstPaper[row.mood] - firstPaper[mix.mood]) / 3 +
    Math.abs(intensities.indexOf(row.intensity) - intensities.indexOf(mix.intensity));
}

export function orderByMix(rows: Row[], mix: Mix | null) {
  return mix ? [...rows].sort((a, b) => mixDistance(a, mix) - mixDistance(b, mix)) : rows;
}
