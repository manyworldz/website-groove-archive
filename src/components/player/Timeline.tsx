import { useState } from 'react';
import { usePlayer } from '@/context/PlayerProvider';

function time(seconds: number) {
  const s = Math.round(seconds);
  const hours = Math.floor(s / 3600);
  const minutes = Math.floor(s / 60) % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return (hours ? hours + ':' + pad(minutes) : minutes) + ':' + pad(s % 60);
}

export default function Timeline() {
  const { progress, durationSec, seekTo } = usePlayer();
  const [preview, setPreview] = useState<number | null>(null);
  const elapsed = Math.round(progress * durationSec);
  const total = durationSec ? time(durationSec) : '--:--';

  return (
    <div className="player-time">
      <span>{time(elapsed)}</span>
      <div className="player-track">
        <input type="range" min={0} max={durationSec} value={elapsed} disabled={!durationSec}
          aria-label="Seek" aria-valuetext={time(elapsed) + ' of ' + total}
          style={{ backgroundSize: progress * 100 + '% 4px, 100% 4px' }}
          onChange={event => seekTo(event.currentTarget.valueAsNumber)}
          onPointerMove={event => {
            if (event.pointerType !== 'mouse') return;
            const rect = event.currentTarget.getBoundingClientRect();
            setPreview(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
          }}
          onPointerLeave={() => setPreview(null)}
        />
        {preview !== null && <span aria-hidden="true" style={{left: preview * 100 + '%'}}>{time(preview * durationSec)}</span>}
      </div>
      <span>{total}</span>
    </div>
  );
}
