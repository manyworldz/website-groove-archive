'use client';

import { useMixPreference } from '@/components/home/VantageContext';
import { orderByMix } from '@/lib/mixOrder';
import { Sleeve } from '@/components/Sleeve';
import { sleeveFor } from '@/lib/sleeves';
import { useCallback, useEffect, useMemo, useState } from "react";
import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { IconButton } from "@/components/ui";
import { YouTubeIcon, SCIcon, SearchIcon } from "@/components/icons";
import { usePlayerActions } from "@/context/PlayerProvider";
import { SetFilterControls } from "@/components/SetFilterControls";
import { buildGenreOptions, defaultFilters, filterSets, searchSets } from "@/lib/setFilters";
import { GenreTooltip } from "@/components/GenreTooltip";
import type { Genre, Row } from "@/lib/types";
import { useSearchParams } from "next/navigation";
import { sanitizePrimaryMediaUrl } from "@/lib/sanitize";

const ROW_COLS =
  "grid grid-cols-[54px_minmax(0,1fr)_clamp(7rem,28vw,220px)_clamp(5rem,18vw,88px)] items-center gap-3";

type Props = {
  rows: Row[];
  genres: Genre[];
};

export default function ListPageClient({ rows, genres }: Props) {
  const mix = useMixPreference();
  const { play } = usePlayerActions();
  const searchParams = useSearchParams();

  const searchQ = searchParams.get("q") ?? "";
  const [q, setQ] = useState(searchQ);
  const [filters, setFilters] = useState(defaultFilters);

  useEffect(() => {
    setQ(searchQ);
  }, [searchQ]);

  const genreOptions = useMemo(() => buildGenreOptions(rows), [rows]);
  const filtered = useMemo(
    () => orderByMix(searchSets(filterSets(rows, filters), q), mix),
    [rows, filters, q, mix],
  );

  const byLabel = useMemo(() => {
    const m = new Map<string, string>();
    genres.forEach(g => {
      if (g.label) m.set(g.label.toLowerCase(), g.explanation);
    });
    return m;
  }, [genres]);

  const explanationFor = useCallback(
    (label: string | null | undefined) => {
      if (!label) return undefined;
      return byLabel.get(label.toLowerCase()) || undefined;
    },
    [byLabel],
  );

  const [isNarrow, setIsNarrow] = useState(false);
  useEffect(() => {
    const update = () => setIsNarrow(window.innerWidth < 640);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const estimateSize = useCallback(() => (isNarrow ? 144 : 84), [isNarrow]);

  const rowVirtualizer = useWindowVirtualizer({
    count: filtered.length,
    estimateSize,
    overscan: 8,
  });

  return (
    <section className="shop-width archive-list pt-10 pb-24">
      <h1 className="shop-title">The list</h1>
      <div>
        <div>
          <div className="sticky top-[var(--tga-header-height)] z-10 bg-[#111118f5] backdrop-blur">
            <div className="flex flex-col items-center gap-3 border-b border-white/20 px-3 py-4 xl:flex-row xl:items-end xl:gap-6 xl:px-5">
              <label className="flex h-[42px] w-full max-w-sm items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 focus-within:ring-2 focus-within:ring-slate-400 sm:max-w-2xl lg:max-w-none xl:min-w-0 xl:flex-1">
                <SearchIcon />
                <input
                  type="search"
                  aria-label="Search sets"
                  value={q}
                  onChange={event => setQ(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent text-base text-inherit outline-none placeholder:text-[#bbb8c7] sm:text-sm"
                  placeholder="Type to filter"
                />
              </label>
              <SetFilterControls genres={genreOptions} value={filters} onChange={setFilters} count={filtered.length} />
            </div>

            <div
              className={`${ROW_COLS} hidden border-b border-white/20 px-4 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#bbb8c7] sm:grid`}
            >
              <div /><div>title</div>
              <div className="text-center">genre</div>
              <div className="text-center">links</div>
            </div>
          </div>

          {filtered.length === 0 && (
            <p className="px-4 py-10 text-center text-sm text-[#bbb8c7]">
              No sets match. Try changing your search or filters.
            </p>
          )}
          <div style={{ height: rowVirtualizer.getTotalSize(), position: "relative" }}>
            {rowVirtualizer.getVirtualItems().map(vi => {
              const r = filtered[vi.index];
              const feel = [r.intensity, r.mood].filter(Boolean).join(" · ");
              const tags = [r.classification, r.secondaryGenre].map(label => label?.trim()).filter((label): label is string => !!label).map(label => (
                <GenreTooltip key={label} label={label} description={explanationFor(label)} />
              ));
              const primaryLink = sanitizePrimaryMediaUrl(r);
              const disabledLink = !primaryLink;

              return (
                <div
                  key={vi.key}
                  data-index={vi.index}
                  ref={rowVirtualizer.measureElement}
                  className="absolute left-0 right-0"
                  style={{ transform: `translateY(${vi.start}px)` }}
                >
                  {/* desktop/tablet row */}
                  <div
                    className={`${ROW_COLS} px-4 py-3 border-b border-white/15 hover:bg-white/5 transition hidden sm:grid rounded-md group focus-within:ring-2 focus-within:ring-black/10`}
                  >
                    <Sleeve print={sleeveFor(r)} genre={r.classification} />
                    <div className="py-2 min-w-0">
                      <a
                        href={primaryLink || "#"}
                        className="block truncate text-[0.98rem] font-medium text-inherit transition-colors group-hover:text-orange-200 group-hover:underline focus:text-orange-200 focus:underline"
                        title={r?.set}
                        aria-disabled={disabledLink || undefined}
                        tabIndex={disabledLink ? -1 : undefined}
                      >
                        {r?.set}
                      </a>
                      {feel && <p className="text-sm text-[#bbb8c7]">{feel}</p>}
                    </div>

                    <div className="flex flex-wrap justify-center gap-1 py-1">{tags}</div>

                    <div className="py-1">
                      <div className="grid grid-cols-2 w-[88px] mx-auto place-items-center">
                        {r?.soundcloud ? (
                          <IconButton
                            title="play on SoundCloud"
                            ariaLabel="play on SoundCloud"
                            onClick={() => play(r, "soundcloud")}
                            variant="inverted"
                          >
                            <SCIcon />
                          </IconButton>
                        ) : (
                          <span className="w-11 h-11" />
                        )}

                        {r?.youtube ? (
                          <IconButton
                            title="play on YouTube"
                            ariaLabel="play on YouTube"
                            onClick={() => play(r, "youtube")}
                            variant="inverted"
                          >
                            <YouTubeIcon />
                          </IconButton>
                        ) : (
                          <span className="w-11 h-11" />
                        )}
                      </div>
                    </div>
                  </div>

                  <article className="sm:hidden border-b border-white/20 px-3 pt-3 pb-4">
                    <div className="flex items-start gap-3">
                      <span className="w-10"><Sleeve print={sleeveFor(r)} genre={r.classification} /></span>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold leading-snug line-clamp-2 text-inherit">{r?.set}</div>
                        {feel && <p className="mt-1 text-sm text-[#bbb8c7]">{feel}</p>}
                        <div className="mt-2 flex flex-wrap gap-1">{tags}</div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {r?.soundcloud && (
                          <IconButton
                            title="Play on SoundCloud"
                            ariaLabel="Play on SoundCloud"
                            onClick={() => play(r, "soundcloud")}
                            variant="inverted"
                          >
                            <SCIcon />
                          </IconButton>
                        )}
                        {r?.youtube && (
                          <IconButton
                            title="Play on YouTube"
                            ariaLabel="Play on YouTube"
                            onClick={() => play(r, "youtube")}
                            variant="inverted"
                          >
                            <YouTubeIcon />
                          </IconButton>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
