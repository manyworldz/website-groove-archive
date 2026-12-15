// src/components/Header.tsx
'use client';
import { type CSSProperties, useEffect, useRef } from 'react';
import { SearchIcon } from './icons';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function ResourceHints() {
  return (
    <>
      <link rel="preconnect" href="https://i.ytimg.com"/>{/* speed up thumbs */}
      <link rel="preconnect" href="https://i1.sndcdn.com"/>{/* speed up SC thumbs */}
    </>
  );
}

function ArchiveRecord() {
  return (
    <span className="archive-logo" aria-hidden="true">
      <Image src="/icons/archive-record.png" alt="" width={80} height={80} loading="eager" />
    </span>
  );
}

export function WordmarkHeader({ onSearch }: { onSearch: () => void }) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateHeaderHeightVar = () => {
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 0;
      document.documentElement.style.setProperty('--tga-header-height', `${Math.round(headerHeight)}px`);
    };

    updateHeaderHeightVar();
    window.addEventListener('resize', updateHeaderHeightVar);
    const updateBackdrop = () => headerRef.current?.toggleAttribute('data-scrolled', window.scrollY > 0);
    updateBackdrop();
    window.addEventListener('scroll', updateBackdrop, { passive: true });

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => updateHeaderHeightVar())
        : null;
    if (observer && headerRef.current) observer.observe(headerRef.current);

    return () => {
      window.removeEventListener('resize', updateHeaderHeightVar);
      window.removeEventListener('scroll', updateBackdrop);
      observer?.disconnect();
    };
  }, []);

  const navLinks = [
    { href: '/', label: 'Vantage' },
    { href: '/list', label: 'List' },
    { href: '/artists', label: 'Artists' },
    { href: '/heatmaps', label: 'Heatmaps' },
  ];

  return (
    <header ref={headerRef} className="masthead">
      <div className="shop-width">
        <Link href="/" className="wordmark"><ArchiveRecord />The Groove Archive</Link>
        <nav className="archive-rail" aria-label="Main">
          {navLinks.map(({href, label}) => (
            <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined}>
              <span aria-hidden="true" className="nav-symbol" style={{ '--symbol': 'url(/icons/' + label.toLowerCase() + '.svg)' } as CSSProperties} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <button aria-label="Search archive" onClick={onSearch}><SearchIcon /></button>
        <Link className="suggest-link" href="/suggest" aria-current={pathname === '/suggest' ? 'page' : undefined}>＋ Suggest</Link>
      </div>
    </header>
  );
}
