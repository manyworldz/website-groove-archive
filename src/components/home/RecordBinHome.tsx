'use client';

import Link from 'next/link';
import { useContext, useEffect, useMemo, useRef } from 'react';
import { createSeededRandom, resolveRecordBinMediaTargets, shuffleRecordBinDeck } from '@/components/record-bin/deck';
import { useSiteData } from '@/context/SiteDataContext';
import { usePlayerActions } from '@/context/PlayerProvider';
import { buildGenreOptions, defaultFilters, filterSets } from '@/lib/setFilters';
import { sleeveFor } from '@/lib/sleeves';
import { Sleeve } from '../Sleeve';
import { FlightDeck } from './DeckButtons';
import { orderByMix } from '@/lib/mixOrder';
import { FilterToggle, SetFilterControls } from '../SetFilterControls';
import { VantageContext } from './VantageContext';

export default function RecordBinHome() {
  const { rows } = useSiteData();
  const { play } = usePlayerActions();
  const state = useContext(VantageContext);
  if (!state) throw new Error('VantageProvider missing');
  const { mix, setMix, shuffleSeed, setShuffleSeed, filters, setFilters, index, setIndex, expanded, setExpanded } = state;
  const touch = useRef(0);
  const playable = useMemo(() => rows.filter(row =>
    row.set.trim() && resolveRecordBinMediaTargets(row).primaryOpenUrl), [rows]);
  const deck = useMemo(() => shuffleRecordBinDeck(playable, createSeededRandom(shuffleSeed)), [playable, shuffleSeed]);
  const genres = useMemo(() => buildGenreOptions(deck), [deck]);
  const records = useMemo(() => orderByMix(filterSets(deck, filters), mix), [deck, filters, mix]);
  const count = records.length;
  const active = records[index];
  // Reserve the first slot for the initial feature. Browsing never moves the prints.
  const shelf = records.slice(1, 16);
  const print = active && sleeveFor(active);
  const source = active && resolveRecordBinMediaTargets(active).soundcloudUrl ? 'soundcloud' : 'youtube';
  const activeFilters = Object.entries(filters).filter(([, value]) => value !== 'All').length;

  function shuffle() {
    if (count < 2) return;
    const seed = String(Math.random());
    const shuffled = shuffleRecordBinDeck(playable, createSeededRandom(seed));
    const next = orderByMix(filterSets(shuffled, filters), mix);
    setShuffleSeed(seed);
    setIndex(next[0] === active ? 1 : 0);
  }

  function move(step: number) {
    if (count) setIndex(i => (i + step + count) % count);
  }

  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (document.querySelector('dialog[open]') || event.altKey || event.ctrlKey || event.metaKey || !count ||
        (event.target instanceof HTMLElement && event.target.closest('input,select,textarea,[contenteditable]'))) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        setIndex(i => (i + count + (event.key === 'ArrowLeft' ? -1 : 1)) % count);
      }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [count, setIndex]);

  return <main className="shop-width">
    <section aria-label="Record Bin">
      {active ? <div className="record-hero">
        <div className="flight-deck">
          <div className="sr-only" aria-live="polite">
            <h1 aria-label={active.set}>{print.artist}</h1>
            {[print.details, active.classification, active.secondaryGenre].filter(Boolean).join(' · ')}
          </div>
          <FlightDeck setName={active.set} mood={active.mood} intensity={active.intensity}
            mix={mix} canShuffle={count > 1} onShuffle={shuffle}
            onPlay={() => play(active, source)}
            onMix={choice => {
              setMix(choice);
              setFilters({ ...defaultFilters, genre: filters.genre });
              setIndex(0);
            }} />
        </div>
        <div className="orbit" onTouchStart={e => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={e => {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 46) move(dx < 0 ? 1 : -1);
          }}>
          <svg className="paths" viewBox="0 0 540 400" aria-hidden="true" style={{color: print.paper[0]}}>
            <g transform="rotate(-23 270 200)">
              <ellipse cx="270" cy="200" rx="300" ry="127" />
              <ellipse cx="270" cy="200" rx="322" ry="146" strokeDasharray="1 7" />
              <circle cx="561" cy="169" r="3.5" />
            </g>
            <g transform="rotate(23 270 200)">
              <ellipse cx="270" cy="200" rx="300" ry="128" />
              <circle cx="537" cy="258" r="3" />
            </g>
          </svg>
          <div className="turntable" key={active.set}>
            <span className="vinyl"><span style={{backgroundColor: print.paper[0]}} /></span>
            <Sleeve print={print} genre={active.classification} />
          </div>
        </div>
      </div> : <div className="py-16"><h2 className="shop-title">No sets found</h2>
        {deck.length ? 'Try another mood, intensity or genre.' : <Link href="/list">Browse the list ↗</Link>}</div>}
      <div className="shelf">
        <h2>Explore</h2>
        <FilterToggle expanded={expanded} activeFilters={activeFilters} onClick={() => setExpanded(!expanded)} />
        <div id="home-filters" className="col-span-full" hidden={!expanded}>
          <SetFilterControls genres={genres} count={count} value={filters} compact
            onChange={next => {
              if (next.mood !== filters.mood || next.intensity !== filters.intensity) setMix(null);
              setIndex(0);
              setFilters(next);
            }} />
        </div>
        <div className="shelf-prints">
          {shelf.map(row => {
            const next = sleeveFor(row);
            return <button key={row.id ?? row.set} aria-current={row === active ? 'true' : undefined} aria-label={row.set} title={row.set} onClick={() => { setIndex(records.indexOf(row)); window.scrollTo(0, 0); }}>
              <Sleeve print={next} genre={row.classification} />
            </button>;
          })}
        </div>
      </div>
    </section>
  </main>;
}
