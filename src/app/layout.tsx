// src/app/layout.tsx
import './globals.css';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import localFont from 'next/font/local';

const TITLE = 'The Groove Archive';
const DESCRIPTION =
  'Discover hand-curated DJ sets, random serves, and festival heatmaps across SoundCloud and YouTube.';

const PREVIEW = {
  url: '/archive-preview.jpg',
  width: 1200,
  height: 630,
  alt: 'The Groove Archive homepage with its DJ set player under the aurora',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://thegroovearchive.com'),
  title: {
    default: TITLE,
    template: `%s | ${TITLE}`,
  },
  description: DESCRIPTION,
  keywords: [
    'The Groove Archive',
    'DJ sets',
    'SoundCloud mixes',
    'YouTube mixes',
    'festival heatmaps',
    'dance music discovery',
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: TITLE,
    type: 'website',
    images: [PREVIEW],
  },
  twitter: {
    card: 'summary_large_image',
    images: [PREVIEW],
    title: TITLE,
    description: DESCRIPTION,
  },
  icons: {
    icon: [{ url: '/icons/archive-record-64.png', type: 'image/png', sizes: '64x64' }],
    apple: [{ url: '/icons/archive-record-180.png', sizes: '180x180' }],
  },
};

const urbanist = localFont({
  src: [
    {
      path: './fonts/Urbanist-latin-wght-normal.woff2',
      weight: '100 900',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-urbanist',
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={urbanist.variable}>
      <body className={`${urbanist.className} relative min-h-screen overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
