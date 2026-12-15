'use client';

import { Fragment, useId, useRef } from 'react';
import { firstPaper, papers } from '@/lib/sleeves';
import { intensities, moods } from '@/lib/types';
import type { Mix } from '@/lib/mixOrder';

export function MixPicker({ value, onChange }: {value: Mix | null; onChange: (mix: Mix | null) => void}) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const selected = value && papers[firstPaper[value.mood] + intensities.indexOf(value.intensity)];
  function choose(mix: Mix | null) {
    onChange(mix);
    dialog.current?.close();
  }

  return <>
    <button className="mix-trigger" title="Mood and drive" aria-label="Mood and drive" aria-haspopup="dialog"
      onClick={() => dialog.current?.showModal()}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        <path d="M5 3v3m0 5v10M12 3v10m0 5v3M19 3v5m0 5v8"/>
        <circle cx="5" cy="8.5" r="2.5"/><circle cx="12" cy="15.5" r="2.5"/><circle cx="19" cy="10.5" r="2.5"/>
      </svg>
      Mix
      {selected && <span className="mix-dot" style={{ backgroundColor: selected[0] }} />}
    </button>
    <dialog ref={dialog} className="mix-dialog" aria-labelledby={titleId}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <MixPanel titleId={titleId} value={value} choose={choose} close={() => dialog.current?.close()} />
    </dialog>
  </>;
}

export function MixPanel({ value, choose, close, titleId }: {
  titleId?: string;
  value: Mix | null; choose: (mix: Mix | null) => void; close: () => void;
}) {
  return (
    <div className="mix-inner">
      <div className="flex items-center justify-between">
        <h2 id={titleId}>Mood &amp; drive</h2>
        <button aria-label="Close mixer" className="mix-close" onClick={close}>×</button>
      </div>
      <div className="mix-grid">
        <strong className="drive-axis">Drive →</strong>
        <strong className="mood-axis">← Mood</strong>
        {intensities.map((drive, i) => <span key={drive} style={{gridColumn:i+3,gridRow:2}}>{drive}</span>)}
        {[...moods].reverse().map((mood, row) => <Fragment key={mood}>
          <span className="mix-row" style={{gridRow:row+3}}>{mood}</span>
          {intensities.map((intensity, i) => {
            const [backgroundColor,color] = papers[firstPaper[mood] + i];
            const checked = value?.intensity === intensity && value.mood === mood;
            return <button key={intensity} style={{backgroundColor, color, gridRow:row+3, gridColumn:i+3}} aria-label={mood + ', ' + intensity}
              aria-pressed={checked} onClick={() => choose({mood,intensity})}>
              {checked && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>}
            </button>;
          })}
        </Fragment>)}
      </div>
      <button className="mix-all" aria-pressed={!value} onClick={() => choose(null)}>All</button>
    </div>
  );
}
