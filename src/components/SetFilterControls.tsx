'use client';

import { defaultFilters, type SetFilters } from '@/lib/setFilters';
import { intensities, moods } from '@/lib/types';

const caption = 'mb-1.5 block pl-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[color:var(--brand-text-muted)]';
const control = 'rounded-full border border-[color:var(--brand-border)] bg-white/90 shadow-sm';

const scales = {
  intensity: { label: 'Intensity', options: intensities },
  mood: { label: 'Mood', options: moods },
};

function Scale({ field, value, onChange }: Pick<Props, 'value' | 'onChange'> & { field: keyof typeof scales }) {
  const { label, options } = scales[field];
  return (
    <fieldset className="min-w-0">
      <legend className={caption}>{label}</legend>
      <div className={`flex p-1 ${control}`}>
        {(['All', ...options] as const).map(option => (
          <label key={option} className="relative flex-auto cursor-pointer">
            <input
              type="radio"
              name={`set-${field}`}
              value={option}
              checked={value[field] === option}
              onChange={() => onChange({ ...value, [field]: option })}
              className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
            <span className="block rounded-full px-1.5 text-center text-[0.8125rem] font-medium leading-8 whitespace-nowrap peer-hover:bg-slate-100 peer-checked:bg-[var(--brand-text)] peer-checked:text-white peer-checked:peer-hover:bg-[var(--brand-text)] peer-focus-visible:ring-2 peer-focus-visible:ring-slate-500 peer-focus-visible:ring-offset-2 sm:px-2.5">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

type Props = {
  genres: string[];
  value: SetFilters;
  onChange: (filters: SetFilters) => void;
  count: number;
  compact?: boolean;
};

export function SetFilterControls({ genres, value, onChange, count, compact }: Props) {
  const active = value.genre !== defaultFilters.genre || value.intensity !== 'All' || value.mood !== 'All';
  return (
    <div className={compact ? "bin-filters" : "shop-filters mx-auto grid w-full max-w-sm items-end gap-x-4 gap-y-2 text-[color:var(--brand-text)] sm:max-w-2xl sm:grid-cols-2 lg:max-w-none lg:w-fit lg:grid-cols-[auto_auto_auto]"}>
      <Scale field="intensity" value={value} onChange={onChange} />
      <Scale field="mood" value={value} onChange={onChange} />
      <div className="flex items-end gap-3 sm:col-span-2 sm:justify-center lg:col-span-1">
        <label className="min-w-0 flex-1 sm:flex-none sm:w-56">
          <span className={caption}>Genre</span>
          <span className="relative block">
            <select
              aria-label="Filter by genre"
              value={value.genre}
              onChange={event => onChange({ ...value, genre: event.target.value })}
              className={`h-[42px] w-full cursor-pointer appearance-none truncate pl-4 pr-8 text-sm font-medium hover:border-slate-400 ${control}`}
            >
              {genres.map(genre => <option key={genre} value={genre}>{compact && genre === "All" ? "All genres" : genre}</option>)}
            </select>
            <svg aria-hidden="true" viewBox="0 0 16 16" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2">
              <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
        </label>
        <div className="flex h-[42px] w-16 shrink-0 flex-col justify-center text-center text-xs tabular-nums text-[color:var(--brand-text-muted)]">
          <span role="status">{count} {count === 1 ? 'set' : 'sets'}</span>
          {active && (
            <button type="button" className="cursor-pointer font-semibold underline underline-offset-2 hover:text-black"
              onClick={() => onChange(defaultFilters)}>Reset filters</button>
          )}
        </div>
      </div>
    </div>
  );
}

export function FilterToggle({ expanded, activeFilters, onClick }: {
  expanded: boolean; activeFilters: number; onClick: () => void;
}) {
  return (
    <button className="filter-toggle" aria-expanded={expanded} aria-controls="home-filters" onClick={onClick}>
      <svg width="17" height="17" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 10h8m6 0h12M3 22h14m6 0h6"/><circle cx="14" cy="10" r="3"/><circle cx="20" cy="22" r="3"/>
      </svg>
      Filters{activeFilters > 0 && ' · ' + activeFilters}
    </button>
  );
}
