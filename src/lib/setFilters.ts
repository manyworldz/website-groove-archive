import type { Row, SetClassification } from './types';

export const ALL_GENRE_LABEL = 'All';
export const UNCLASSIFIED_GENRE_LABEL = 'Unclassified';

export type SetFilters = {
  intensity: NonNullable<Row['intensity']> | 'All';
  mood: NonNullable<Row['mood']> | 'All';
  genre: string;
};

export const defaultFilters: SetFilters = { intensity: 'All', mood: 'All', genre: ALL_GENRE_LABEL };

function genreKey(label?: string | null) {
  return label?.trim().toLowerCase() ?? '';
}

export function buildGenreOptions(items: SetClassification[]) {
  const labels = new Map<string, string>();
  let unclassified = false;
  for (const item of items) {
    if (!genreKey(item.classification) && !genreKey(item.secondaryGenre)) unclassified = true;
    for (const label of [item.classification, item.secondaryGenre]) {
      const key = genreKey(label);
      if (key && label && !labels.has(key)) labels.set(key, label.trim());
    }
  }
  const options = [...labels.values()].sort((a, b) => a.localeCompare(b));
  if (unclassified) options.push(UNCLASSIFIED_GENRE_LABEL);
  return [ALL_GENRE_LABEL, ...options];
}

export function filterSets<T extends SetClassification>(items: T[], filters: SetFilters): T[] {
  const { genre, intensity, mood } = filters;
  const key = genreKey(genre);
  const primary: T[] = [];
  const secondary: T[] = [];

  for (const item of items) {
    if (intensity !== 'All' && item.intensity !== intensity) continue;
    if (mood !== 'All' && item.mood !== mood) continue;
    const first = genreKey(item.classification);
    const second = genreKey(item.secondaryGenre);
    if (genre === ALL_GENRE_LABEL || first === key ||
        (genre === UNCLASSIFIED_GENRE_LABEL && !first && !second)) {
      primary.push(item);
    } else if (second === key) {
      secondary.push(item);
    }
  }
  return primary.concat(secondary);
}

export function searchSets(rows: Row[], query: string) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return rows;
  return rows.filter(row => {
    const text = [row.set, row.classification, row.secondaryGenre, row.intensity, row.mood, row.tier]
      .join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
}
