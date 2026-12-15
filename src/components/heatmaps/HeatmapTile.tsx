'use client';

import React from 'react';
import Link from 'next/link';
import { Sleeve } from '../Sleeve';
import { sleeveFor } from '@/lib/sleeves';
import { slugify } from '@/lib/heatmaps';

interface HeatmapTileProps {
  number?: number;
  title: string;
  date: string;
  isCustom?: boolean;
  lineup?: boolean;
}

export function HeatmapTile({ title, date, number = 1, isCustom = false, lineup = false }: HeatmapTileProps) {
  const slug = isCustom ? 'custom' : slugify(`${title}-${date}`);
  const href = `/heatmaps/${slug}`;

  if (isCustom) return (
    <Link href={href} className="grid aspect-square place-items-center border border-dashed border-white/40 p-3 text-center text-lg font-bold">
      ＋ Make your own
    </Link>
  );

  const print = {
    ...sleeveFor({set: slug}),
    number: 'F' + String(number).padStart(2, '0'),
    artist: title.split(' - ')[0],
    caption: date,
    date: lineup ? 'Lineup' : 'Timetable',
  };

  return <Link href={href} className="poster block">
    <Sleeve print={print} festival />
    <span className="mt-4 flex justify-between text-lg font-bold">{title} <span>↗</span></span>
    <span className="text-sm text-[#bbb8c7]">{date} · {lineup ? 'Lineup preview' : 'Timetable'}</span>
  </Link>;
}
