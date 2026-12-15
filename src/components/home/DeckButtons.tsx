import { PlanetScan } from './PlanetScan';
import type { SetClassification } from '@/lib/types';
import { PlayIcon } from '../icons';
import { MixPicker } from './MixPicker';
import type { Mix } from '@/lib/mixOrder';

type Props = {
  mix: Mix | null;
  canShuffle: boolean;
  onPlay: () => void;
  onShuffle: () => void;
  onMix: (choice: Mix | null) => void;
};

export function DeckButtons({ mix, canShuffle, onPlay, onShuffle, onMix }: Props) {
  return <div className="deck-buttons">
    <button className="play-set" aria-label="Play" onClick={onPlay}><PlayIcon />Play</button>
    <button disabled={!canShuffle} aria-label="Shuffle" title="Shuffle" onClick={onShuffle}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 6h2c6 0 8 12 14 12h2m-4-4 4 4-4 4M3 18h2q3 0 5-4m4-5q2-3 5-3h2m-4-4 4 4-4 4"/></svg>
      Shuffle
    </button>
    <MixPicker value={mix} onChange={onMix} />
  </div>;
}

export function FlightDeck({ setName, mood, intensity, ...buttons }: Props & SetClassification & {
  setName: string;
}) {
  return <>
    <PlanetScan key={setName} mood={mood} intensity={intensity} />
    <DeckButtons {...buttons} />
  </>;
}
