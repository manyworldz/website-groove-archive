'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createSeededRandom, resolveRecordBinMediaTargets, shuffleRecordBinDeck } from '@/components/record-bin/deck';
import { useSiteData } from '@/context/SiteDataContext';
import { usePlayerActions } from '@/context/PlayerProvider';
import { buildGenreOptions, defaultFilters, filterSets } from '@/lib/setFilters';
import { sleeveFor } from '@/lib/sleeves';
import { PlayIcon } from '../icons';
import { Sleeve } from '../Sleeve';
import { SetFilterControls } from '../SetFilterControls';

export default function RecordBinHome({ shuffleSeed }: { shuffleSeed: string }) {
  const { rows } = useSiteData();
  const { play } = usePlayerActions();
  const [filters, setFilters] = useState(defaultFilters);
  const [index, setIndex] = useState(0);
  const [preferVideo, setPreferVideo] = useState(false);
  const touch = useRef(0);
  const deck = useMemo(() => shuffleRecordBinDeck(
    rows.filter(row => row.set.trim() && resolveRecordBinMediaTargets(row).primaryOpenUrl),
    createSeededRandom(shuffleSeed),
  ), [rows, shuffleSeed]);
  const genres = useMemo(() => buildGenreOptions(deck), [deck]);
  const records = filterSets(deck, filters);
  const count = records.length;
  const active = records[index];
  const print = active && sleeveFor(active);
  const { soundcloudUrl, youtubeUrl } = resolveRecordBinMediaTargets(active);
  const video = youtubeUrl && (preferVideo || !soundcloudUrl);
  const provider = video ? 'YouTube' : 'SoundCloud';
  const url = video ? youtubeUrl : soundcloudUrl;

  function move(step: number) {
    if (count) setIndex(i => (i + step + count) % count);
  }

  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || !count ||
        (event.target instanceof HTMLElement && event.target.closest('input,select,textarea,[contenteditable]'))) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        setIndex(i => (i + count + (event.key === 'ArrowLeft' ? -1 : 1)) % count);
      }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [count]);

  return <main className="shop-width">
    <section aria-label="Record Bin">
      {active ? <div className="record-hero">
        <div className="record-info">
          <h1 className="serial">Record bin　 /　 Nº {print.number}</h1>
          <div aria-live="polite">
            <h2 aria-label={active.set} className={print.artist.length > 14 ? 'long-name' : ''}>{print.artist}</h2>
            <p>{print.details}</p>
            <small>{[active.classification,active.secondaryGenre].filter(Boolean).join(' · ')}</small>
          </div>
          <div className="deck-buttons">
            <button className="play-set" onClick={() => play(active, video ? 'youtube' : 'soundcloud')}><PlayIcon /> Play set</button>
            <button disabled={count < 2} aria-label="Show previous record" onClick={() => move(-1)}>←</button>
            <button disabled={count < 2} aria-label="Show next record" onClick={() => move(1)}>→</button>
            <button disabled={count < 2} aria-label="Shuffle records" onClick={() => move(1 + Math.floor(Math.random() * (count - 1)))}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 6h2c6 0 8 12 14 12h2m-4-4 4 4-4 4M3 18h2q3 0 5-4m4-5q2-3 5-3h2m-4-4 4 4-4 4"/></svg>
            </button>
          </div>
          <div className="source">
            {youtubeUrl && soundcloudUrl ? <select aria-label="Playback provider" value={provider} onChange={e => setPreferVideo(e.target.value === 'YouTube')}>
              <option>SoundCloud</option><option>YouTube</option>
            </select> : provider}
            <button aria-label={'Open ' + print.artist + ' on ' + provider} title={'Open on ' + provider}
              onClick={() => url && window.open(url,'_blank','noopener,noreferrer')}>↗</button>
          </div>
        </div>
        <div className="orbit" onTouchStart={e => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={e => {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 46) move(dx < 0 ? 1 : -1);
          }}>
          <div className="turntable" key={active.set}>
            <span className="vinyl"><span style={{backgroundColor: print.paper[0]}} /></span>
            <Sleeve print={print} genre={active.classification} />
          </div>
        </div>
      </div> : <div className="py-16"><h2 className="shop-title">No sets found</h2>
        {deck.length ? 'Try another mood, intensity or genre.' : <Link href="/list">Browse the list ↗</Link>}</div>}
      <div className="shelf">
        <h2>Keep digging</h2>
        <SetFilterControls genres={genres} count={count} value={filters} compact
          onChange={next => {setIndex(0); setFilters(next);}} />
        <div className="shelf-prints">
          {Array.from({ length: Math.max(0, Math.min(5, count - 1)) }, (_,i) => {
            const row = records[(index + i + 1) % count];
            const next = sleeveFor(row);
            return <button key={row.id ?? row.set} title={row.set} onClick={() => move(i + 1)}>
              <Sleeve print={next} genre={row.classification} />{next.artist}
            </button>;
          })}
        </div>
      </div>
    </section>
    <Link href="/heatmaps" className="festival-strip">
      <span><small>Explore the heatmaps</small>Festival Editions</span><span>↗</span>
    </Link>
    <footer><span>The Groove Archive　 /　 {deck.length} sets</span><Link href="/suggest">Suggest a set ↗</Link></footer>
  </main>;
}
