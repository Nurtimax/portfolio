import type { Metadata, Viewport } from 'next';
import { Geologica } from 'next/font/google';

import './globals.css';

import { THEME_SCRIPT } from '@/components/theme-script';
import { SITE } from '@/data/site';

const font = Geologica({ subsets: ['latin', 'cyrillic'], variable: '--font' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: '/',
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description
  },
  twitter: { card: 'summary_large_image' }
};

export const viewport: Viewport = { colorScheme: 'light dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
