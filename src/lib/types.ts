export const intensities = ['Laid-back', 'Steady', 'Driving'] as const;
export const moods = ['Dark', 'Neutral', 'Bright'] as const;

export type SetClassification = {
  classification?: string | null;
  secondaryGenre?: string | null;
  intensity?: (typeof intensities)[number] | null;
  mood?: (typeof moods)[number] | null;
};

export type Row = SetClassification & {
  id?: string;
  set: string;
  tier?: string | null;
  energie?: string | null;
  soundcloud?: string | null;
  youtube?: string | null;
};

export type Genre = { label: string; explanation: string };
export type Provider = "youtube" | "soundcloud";
export type Artist = {
  name: string;
  rating: 'blazing' | 'hot' | 'ok';
};
