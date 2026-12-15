import { sanitizeMediaUrl } from '@/lib/sanitize';
import type { Row, SetClassification } from '@/lib/types';

export type RecordBinDeckItem = SetClassification & {
  id: string;
  title: string;
  primaryOpenUrl: string;
  soundcloudUrl: string | null;
  youtubeUrl: string | null;
};

type RecordBinMediaTargets = {
  primaryOpenUrl: string | null;
  soundcloudUrl: string | null;
  youtubeUrl: string | null;
};

type RandomFn = () => number;
type BuildRecordBinDeckOptions = {
  rng?: RandomFn;
  seed?: string;
};

function hashString(value: string) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }

  return Math.abs(hash);
}

export function createSeededRandom(seedValue: string): RandomFn {
  let seed = hashString(seedValue) || 1;

  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
}

function normalizeClassification(value: string | null | undefined) {
  const trimmed = value?.trim() ?? '';
  return trimmed ? trimmed : null;
}

export function resolveRecordBinMediaTargets(
  row: Pick<Row, 'soundcloud' | 'youtube'> | null | undefined,
): RecordBinMediaTargets {
  if (!row) {
    return {
      primaryOpenUrl: null,
      soundcloudUrl: null,
      youtubeUrl: null,
    };
  }

  const soundcloudUrl = sanitizeMediaUrl(row.soundcloud);
  const youtubeUrl = sanitizeMediaUrl(row.youtube);

  return {
    primaryOpenUrl: soundcloudUrl ?? youtubeUrl,
    soundcloudUrl,
    youtubeUrl,
  };
}

function createRecordBinDeckItem(row: Row): RecordBinDeckItem | null {
  const title = row.set.trim();
  if (!title) return null;

  const { primaryOpenUrl, soundcloudUrl, youtubeUrl } = resolveRecordBinMediaTargets(row);
  if (!primaryOpenUrl) return null;

  return {
    id: `${title.toLowerCase()}|${primaryOpenUrl}`,
    title,
    classification: normalizeClassification(row.classification),
    secondaryGenre: normalizeClassification(row.secondaryGenre),
    intensity: row.intensity,
    mood: row.mood,
    primaryOpenUrl,
    soundcloudUrl,
    youtubeUrl,
  };
}

export function shuffleRecordBinDeck<T>(items: T[], rng: RandomFn = Math.random) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const nextIndex = Math.floor(rng() * (index + 1));
    [shuffled[index], shuffled[nextIndex]] = [shuffled[nextIndex], shuffled[index]];
  }

  return shuffled;
}

export function buildRecordBinDeck(rows: Row[], options: BuildRecordBinDeckOptions = {}) {
  const deck = rows
    .map(createRecordBinDeckItem)
    .filter((item): item is RecordBinDeckItem => Boolean(item));

  const seededRng =
    options.rng ??
    (options.seed ? createSeededRandom(options.seed) : undefined) ??
    createSeededRandom(
      deck
        .map((item) => item.id)
        .join('|'),
    );

  return shuffleRecordBinDeck(deck, seededRng);
}
