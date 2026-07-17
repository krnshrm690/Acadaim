import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Acadaim — Aim Higher. Learn Smarter.',
    template: '%s · Acadaim',
  },
  description:
    'Acadaim is an international tutoring platform — an education operating system for students, parents, and teachers.',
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
