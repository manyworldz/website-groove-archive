import { useId } from 'react';
import { intensities, type SetClassification } from '@/lib/types';

// Draw a profile from the archive tags. Higher drive adds tighter, taller peaks.
export function spectrum(level: number) {
  if (!level) return 'M0 60H160';
  return Array.from({ length: 161 }, (_, x) => {
    const phase = x * (0.12 + level * 0.1);
    const envelope = Math.sin(Math.PI * x / 160) ** 2;
    const signal = Math.sin(phase) + 0.6 * Math.sin(phase * 2.4) + 0.35 * Math.sin(phase * 4.1);
    return `${x ? 'L' : 'M'}${x} ${(60 + envelope * signal * level * 4).toFixed(1)}`;
  }).join(' ');
}

function Sun() {
  return (
    <g transform="translate(80 60)">
      {Array.from({ length: 36 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 10})`} d={i % 3 === 0 ? 'M0-34V-51' : 'M0-36V-42'}
          strokeWidth={i % 3 === 0 ? 1.6 : 1} strokeLinecap="round" />
      ))}
      <circle r="31" fill="currentColor" fillOpacity=".35" strokeWidth="2" />
      <circle r="24" fill="currentColor" fillOpacity=".32" stroke="none" />
    </g>
  );
}

function BlackHole() {
  return (
    <g transform="translate(80 60) rotate(-17)">
      <circle r="34" strokeOpacity=".25" strokeWidth="5" />
      <circle r="30" fill="#030b10" strokeWidth="2" />
      <path d="M-59 0Q-42-2-29-18A34 34 0 0 1 29-18Q42-2 59 0" strokeWidth="2" />
      <path d="M-59 0Q-38 4-23 23A32 32 0 0 0 23 23Q38 4 59 0" opacity=".55" />
      <ellipse rx="60" ry="7" strokeWidth="1.5" />
      <ellipse rx="55" ry="3" fill="currentColor" fillOpacity=".65" />
    </g>
  );
}

function Planet() {
  return (
    <g transform="rotate(-23 80 60)" strokeWidth=".8">
      <circle cx="80" cy="60" r="45" fill="currentColor" fillOpacity=".2" />
      {[-4,-3,-2,-1,0,1,2,3,4].map(i => {
        const r = Math.sqrt(45 ** 2 - (i * 10) ** 2);
        return <ellipse key={i} cx="80" cy={60 + i * 10} rx={r} ry={r * .12} opacity=".52" />;
      })}
      {[12, 27, 39].map(r => <ellipse key={r} cx="80" cy="60" rx={r} ry="45" opacity=".5" />)}
    </g>
  );
}

export const bodies = { Bright: Sun, Neutral: Planet, Dark: BlackHole };

function Waveform({ drive }: { drive: number }) {
  const id = useId();
  const trace = spectrum(drive);
  return (
    <g strokeLinejoin="round">
      <path d={trace} className="scan-trace" strokeWidth="1.8" />
      <defs>
        <linearGradient id={`${id}-trail`}>
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".8" stopColor="white" stopOpacity=".65" />
          <stop offset=".95" stopColor="white" />
        </linearGradient>
        {/* Sweep at a constant horizontal speed even through the steepest peaks. */}
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="160" height="120">
          <rect className="scan-sweep" x="-54" width="54" height="120" stroke="none" fill={`url(#${id}-trail)`} />
        </mask>
      </defs>
      <g className="scan-pulse">
        <path d={trace} stroke="white" strokeWidth="2.6" mask={`url(#${id})`} />
      </g>
    </g>
  );
}

export function PlanetScan({ mood, intensity }: SetClassification) {
  const Body = mood && bodies[mood];
  const drive = intensity ? intensities.indexOf(intensity) + 1 : 0;
  return (
    <div className="deck-screen">
      <dl aria-live="polite" aria-atomic="true">
        <dt>Mood</dt>
        <dd>{mood ?? 'Unknown'}</dd>
        <dt>Drive</dt>
        <dd>{intensity ?? 'Unknown'}</dd>
      </dl>
      <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M6 22V10h12m124 0h12v12M6 98v12h12m124 0h12V98" opacity=".65" />
        {Body && <g className={mood === 'Bright' ? 'scan-sun' : mood === 'Neutral' ? 'scan-planet' : 'scan-black-hole'}><Body /></g>}
        <Waveform drive={drive} />
      </svg>
    </div>
  );
}
