import type { Metadata } from 'next';
import { EarningsPageClient } from './EarningsPageClient';

export const metadata: Metadata = {
  title: 'Earnings',
  description: 'A mock summary of your tutoring earnings and payouts on Acadaim.',
};

export default function TutorEarningsPage() {
  return <EarningsPageClient />;
}
