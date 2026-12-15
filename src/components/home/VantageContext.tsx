'use client';

import { createContext, useContext, type ReactNode, useState } from 'react';
import { defaultFilters } from '@/lib/setFilters';
import type { Mix } from '@/lib/mixOrder';

function useVantageState(initialSeed: string) {
  const [shuffleSeed, setShuffleSeed] = useState(initialSeed);
  const [filters, setFilters] = useState(defaultFilters);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [mix, setMix] = useState<Mix | null>(null);
  return { mix, setMix, shuffleSeed, setShuffleSeed, filters, setFilters, index, setIndex, expanded, setExpanded };
}

export const VantageContext = createContext<ReturnType<typeof useVantageState> | null>(null);

export function useMixPreference() {
  return useContext(VantageContext)?.mix ?? null;
}

// The site layout survives route changes, so either home link restores the same sleeve.
export function VantageProvider({ shuffleSeed, children }: { shuffleSeed: string; children: ReactNode }) {
  const value = useVantageState(shuffleSeed);
  return <VantageContext.Provider value={value}>{children}</VantageContext.Provider>;
}
