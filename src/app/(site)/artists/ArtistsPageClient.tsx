'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSiteData } from '@/context/SiteDataContext';
import { Sleeve } from '@/components/Sleeve';
import { sleeveFor } from '@/lib/sleeves';
import type { Artist } from '@/lib/types';

type Rating = Artist['rating'];

type ArtistsPageClientProps = {
  artistsByRating: Record<Rating, Artist[]>;
};

export function getArtistListHref(artistName: string) {
  return `/list?q=${encodeURIComponent(artistName)}`;
}

export default function ArtistsPageClient({ artistsByRating }: ArtistsPageClientProps) {
  const { rows } = useSiteData();
  const [query, setQuery] = useState('');
  const artists = Object.values(artistsByRating).flat()
    .filter(a => a.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a,b) => a.name.localeCompare(b.name));

  return <main className="shop-width pt-10 pb-24">
    <h1 className="shop-title">Artists</h1>
    <input type="search" aria-label="Search artists" placeholder="Search artists" value={query}
      onChange={event => setQuery(event.target.value)} className="mb-8 w-full max-w-md rounded-full border border-white/25 px-5 py-3" />
    {!artists.length && <p>No artists found.</p>}
    <div className="grid gap-x-10 md:grid-cols-2">
      {artists.map(({name, rating}) => {
        const recording = rows.find(row => row.set.toLowerCase().includes(name.toLowerCase()));
        return <Link key={name} href={getArtistListHref(name)} aria-label={name}
          className="flex items-center gap-4 border-t border-white/20 py-4 font-bold">
          <span className="grid w-14 shrink-0 place-items-center">
            {recording ? <Sleeve print={sleeveFor(recording)} genre={recording.classification} /> : <span className="grooves" />}
          </span>
          {name}
          <span className="ml-auto font-mono text-xs uppercase text-orange-200">{rating} ↗</span>
        </Link>;
      })}
    </div>
  </main>;
}
