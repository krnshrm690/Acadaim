import type { Metadata } from 'next';
import { DsCheckClient } from './DsCheckClient';

export const metadata: Metadata = {
  title: 'DS smoke check',
  robots: { index: false, follow: false },
};

/**
 * Feature A2 exit criteria: DS primitives render in both themes inside
 * apps/web, zero re-styling. Not linked from product nav — an engineering
 * check, not a product page.
 */
export default function DsCheckPage() {
  return <DsCheckClient />;
}
