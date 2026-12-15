'use client';

import { Sleeve } from '@/components/Sleeve';
import { sleeveFor } from '@/lib/sleeves';
import { CompactToggle, OpenPlayerButton } from './PlayerButtons';
import { usePlayer } from '@/context/PlayerProvider';
import Timeline from './Timeline';

export default function CompactPillPlayer() {
  const { current, playing, toggle, setOpen, open } = usePlayer();
  if (!current) return null;
  return (
    <section className="player-mini" aria-label="Mini player" hidden={open}>
      <span className="player-art"><Sleeve print={sleeveFor(current.row)} genre={current.row.classification} /></span>
      <CompactToggle playing={playing} toggle={toggle} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold" title={current.row.set}>{current.row.set}</p>
        <Timeline />
      </div>
      <OpenPlayerButton onClick={() => setOpen(true)} />
    </section>
  );
}
