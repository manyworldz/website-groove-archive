import type { SVGProps } from 'react';

// Tiny inline icons to avoid new deps
const Play = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden {...props}>
    <path d="M8 5v14l11-7z" />
  </svg>
);
const Pause = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden {...props}>
    <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
  </svg>
);
const Expand = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden {...props}>
    <path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5" />
  </svg>
);

type ToggleProps = { playing: boolean; toggle: () => void };

export function CompactToggle({ playing, toggle }: ToggleProps) {
  return (
    <button
      aria-label={playing ? 'Pause' : 'Play'}
      onClick={toggle}
      className="archive-action hover-lift"
    >
      {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
    </button>
  );
}

export function OpenPlayerButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="player-icon"
      aria-label="Open player"
      title="Open player"
    >
      <Expand className="h-4 w-4" />
    </button>
  );
}

export function PlayPauseButton({ playing, toggle }: ToggleProps) {
  return (
    <button
      onClick={toggle}
      className="archive-action hover-lift"
      aria-label={playing? 'Pause':'Play'}
    >
      {playing? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden><path fill="currentColor" d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>
      ):(
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden><path fill="currentColor" d="M8 5v14l11-7z"/></svg>
      )}
    </button>
  );
}

export function MinimizeButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="player-icon" aria-label="Minimize" title="Minimize">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m5 9 7 7 7-7"/></svg>
    </button>
  );
}
