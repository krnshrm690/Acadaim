import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Providers } from './providers';
import './globals.css';

const SITE_NAME = 'Acadaim';
const SITE_DESCRIPTION =
  'Acadaim is an international tutoring platform — premium 1-on-1 lessons with verified expert tutors, wherever you are.';
const SITE_URL = 'https://acadaim.example.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Acadaim — Aim Higher. Learn Smarter.',
    template: '%s · Acadaim',
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: 'Acadaim — Aim Higher. Learn Smarter.',
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Acadaim — Aim Higher. Learn Smarter.',
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
