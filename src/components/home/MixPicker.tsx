'use client';

import { Fragment, useId, useRef } from 'react';
import { bodies, spectrum } from './PlanetScan';
import { firstPaper, papers } from '@/lib/sleeves';
import { intensities, moods } from '@/lib/types';
import type { Mix } from '@/lib/mixOrder';

export function MixPicker({ value, onChange }: {value: Mix | null; onChange: (mix: Mix | null) => void}) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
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
      {value && <span className="mix-dot" />}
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
        {intensities.map((drive, i) => <span className="mix-column" key={drive} style={{gridColumn:i+2}}>
          {drive}
          <svg viewBox="0 35 160 50" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path d={spectrum(i+1)} />
          </svg>
        </span>)}
        {[...moods].reverse().map((mood, row) => {
          const Body = bodies[mood];
          return <Fragment key={mood}>
          <span className="mix-row" style={{gridRow:row+2}}>{mood}</span>
          {intensities.map((intensity, i) => {
            const paper = papers[firstPaper[mood] + i];
            const tint = mood === 'Dark' && i === 2 ? paper[1] : paper[0];
            const checked = value?.intensity === intensity && value.mood === mood;
            return <button key={intensity} style={{color:tint, gridRow:row+2, gridColumn:i+2}} aria-label={mood + ', ' + intensity}
              aria-pressed={checked} onClick={() => choose({mood,intensity})}>
              <svg className="mix-body" viewBox="0 0 160 120" fill="none" stroke="currentColor" aria-hidden="true"><Body /></svg>
              {checked && <svg className="mix-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>}
            </button>;
          })}
        </Fragment>;
        })}
      </div>
      <button className="mix-all" aria-pressed={!value} onClick={() => choose(null)}>All</button>
    </div>
  );
}
