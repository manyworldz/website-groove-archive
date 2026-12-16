import type { Artist, Genre, Row } from '@/lib/types';

export const fixtureRows: Row[] = [
  {
    set: 'Live from Lost Village - Demi Riquisimo b2b Nyra',
    classification: 'House',
    secondaryGenre: 'Trance & Hard House',
    intensity: 'Driving',
    mood: 'Bright',
    tier: 'blazing',
    youtube: 'https://youtu.be/lostvillage1',
  },
  {
    set: 'Canal Morning with Octo Octa',
    classification: 'House',
    intensity: 'Laid-back',
    mood: 'Bright',
    tier: 'hot',
    youtube: 'https://youtu.be/canalmornin2',
    soundcloud: 'https://soundcloud.com/fixture/canal-morning',
  },
  {
    set: 'Warehouse Pressure with SPFDJ',
    classification: 'Techno',
    intensity: 'Driving',
    mood: 'Dark',
    tier: 'blazing',
    youtube: 'https://youtu.be/warehouse33',
  },
  {
    set: 'Festival Anthems & Big Room - Archive Cut',
    classification: 'Techno',
    secondaryGenre: 'Melodic House & Techno',
    intensity: 'Driving',
    mood: 'Neutral',
    tier: 'hot',
    youtube: 'https://youtu.be/festival444',
  },
  {
    set: 'Sunrise Selector with Batu',
    classification: 'UK Garage & Breaks',
    secondaryGenre: 'House',
    intensity: 'Steady',
    mood: 'Bright',
    tier: 'ok',
    youtube: 'https://youtu.be/sunrise5555',
  },
  {
    set: 'Rainy Tramlines with Helena Hauff',
    classification: 'House',
    intensity: 'Steady',
    mood: 'Dark',
    tier: 'ok',
    youtube: 'https://youtu.be/tramlines66',
  },
];

export const fixtureGenres: Genre[] = [
  { label: 'House', explanation: 'Warm rollers and club-ready 4/4.' },
  { label: 'Techno', explanation: 'Warehouse pressure and late-night drive.' },
  { label: 'UK Garage & Breaks', explanation: 'Broken rhythms and steppy tension.' },
  { label: 'Trance & Hard House', explanation: 'Rolling bass and melodic releases.' },
  { label: 'Melodic House & Techno', explanation: 'Long builds and recurring synth themes.' },
];

export const fixtureArtists: Artist[] = [
  { name: 'Demi Riquisimo', rating: 'blazing' },
  { name: 'SPFDJ', rating: 'blazing' },
  { name: 'Octo Octa', rating: 'hot' },
  { name: 'Helena Hauff', rating: 'hot' },
  { name: 'Batu', rating: 'ok' },
  { name: 'Nyra', rating: 'ok' },
];
