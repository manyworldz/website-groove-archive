// src/components/AppShell.tsx
'use client';

import { ReactNode, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { WordmarkHeader, ResourceHints } from '@/components/Header';
import CommandBar from '@/components/CommandBar';
import CompactPillPlayer from '@/components/player/CompactPillPlayer';
import PlayerModal from '@/components/PlayerModal';
import ScrollTopFab from '@/components/ScrollTopFab';
import { SiteDataProvider, type SiteData } from '@/context/SiteDataContext';

type Route = 'home' | 'list' | 'artists' | 'heatmaps' | 'suggest';

export default function AppShell({ children, data }: { children: ReactNode; data: SiteData }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const onNavigate = (r: Route) => router.push(r === 'home' ? '/' : `/${r}`);

  return (
    <SiteDataProvider value={data}>
      <div className="site-frame">
        <ResourceHints />
        <div className="observatory flex min-h-[100svh] flex-col" data-aurora={pathname === '/' ? 'full' : 'soft'}>
          <WordmarkHeader onSearch={() => setSearchOpen(true)} />
          <div className="min-h-0 flex-1">{children}</div>
        </div>
        <CommandBar open={searchOpen} setOpen={setSearchOpen} rows={data.rows} onNavigate={onNavigate} />
        <ScrollTopFab />
        <CompactPillPlayer />
        <PlayerModal />
      </div>
    </SiteDataProvider>
  );
}
