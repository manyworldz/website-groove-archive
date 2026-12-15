'use client';

import React, { useRef, useState } from 'react';
import { GalleryLink } from '@/components/heatmaps/HeatmapPrimitives';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useHeatmaps } from '@/hooks/useHeatmaps';
import { HeatmapExportRenderer } from '@/components/heatmaps/HeatmapExportRenderer';
import { HeatmapRenderer } from '@/components/heatmaps/HeatmapRenderer';
import { exportHeatmapPng } from '@/lib/heatmapExport';
import { slugify, isLineup } from '@/lib/heatmaps';

export default function HeatmapDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { getBySlug, loading, error } = useHeatmaps();
  const heatmap = getBySlug(slug);
  
  const [exportError, setExportError] = useState<string | null>(null);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const exportRef = useRef<HTMLDivElement | null>(null);

  async function handlePngExport() {
    if (!heatmap || !exportRef.current) return;
    setExportError(null);
    setIsExportingPng(true);
    try {
      await exportHeatmapPng(exportRef.current, `${slugify(heatmap.title)}-${isLineup(heatmap.rows) ? 'lineup' : 'heatmap'}.png`);
    } catch (e: unknown) {
      setExportError(e instanceof Error ? e.message : 'Export failed');
    } finally {
      setIsExportingPng(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-neutral-200 border-t-neutral-900" />
      </div>
    );
  }

  if (error || !heatmap) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-4xl font-black tracking-tighter">Heatmap not found</h1>
        <p className="mt-4 text-neutral-500">We couldn&apos;t find the heatmap you&apos;re looking for.</p>
        <div className="mt-8 flex justify-center"><GalleryLink recovery /></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen  pb-4 pt-3 sm:pb-20 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-0 flex items-center justify-between sm:mb-8">
          <GalleryLink />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {exportError && (
              <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700 shadow-sm">
                {exportError}
              </div>
            )}

            <HeatmapRenderer
              groupKey={heatmap.key}
              title={heatmap.title}
              date={heatmap.date}
              rows={heatmap.rows}
              registerRef={isLineup(heatmap.rows) ? el => { exportRef.current = el; } : undefined}
              pxPerMin={1.2}
              onExportPng={handlePngExport}
              isExportingPng={isExportingPng}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {heatmap && !isLineup(heatmap.rows) && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0"
          style={{ left: -20000 }}
        >
          <HeatmapExportRenderer
            ref={exportRef}
            title={heatmap.title}
            date={heatmap.date}
            rows={heatmap.rows}
            pxPerMin={1.2}
          />
        </div>
      )}
    </div>
  );
}
