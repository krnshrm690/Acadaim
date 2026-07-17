import type { Metadata } from 'next';
import { FavouritesPageClient } from './FavouritesPageClient';

export const metadata: Metadata = {
  title: 'Favourite Tutors',
  description: 'Tutors you have saved for later on Acadaim.',
};

export default function DashboardFavouritesPage() {
  return <FavouritesPageClient />;
}
