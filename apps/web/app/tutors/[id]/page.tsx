import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllTutorIds, getSimilarTutors, getTutorProfile } from './profileData';
import { TutorProfileClient } from './TutorProfileClient';

const SITE_URL = 'https://acadaim.example.com';

export function generateStaticParams() {
  return getAllTutorIds().map((id) => ({ id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const profile = getTutorProfile(params.id);
  if (!profile) {
    return { title: 'Tutor not found' };
  }

  const title = `${profile.name} — ${profile.subjects.join(', ')} Tutor`;
  const description = `${profile.name} teaches ${profile.subjects.join(', ')} with ${profile.experienceYears} years of experience. Rated ${profile.rating.toFixed(1)}/5 from ${profile.reviews} reviews. Book a trial lesson on Acadaim.`;
  const url = `${SITE_URL}/tutors/${profile.id}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'profile',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const profile = getTutorProfile(params.id);
  if (!profile) {
    notFound();
  }

  const similarTutors = getSimilarTutors(profile, 4);
  const url = `${SITE_URL}/tutors/${profile.id}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: profile.name,
        url,
        jobTitle: `${profile.subjects.join(', ')} Tutor`,
        knowsLanguage: profile.languages,
        nationality: profile.country,
        description: profile.bio,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: profile.rating,
          reviewCount: profile.reviews,
        },
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Acadaim',
        url: SITE_URL,
        employee: {
          '@type': 'Person',
          name: profile.name,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Find a Tutor', item: `${SITE_URL}/tutors` },
          { '@type': 'ListItem', position: 3, name: profile.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="wrap" style={{ paddingTop: 24 }}>
        <ol
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            padding: 0,
            margin: 0,
            listStyle: 'none',
            font: 'var(--text-body-sm)',
            color: 'var(--text-secondary)',
          }}
        >
          <li>
            <Link href="/" style={{ color: 'var(--text-secondary)' }}>
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/tutors" style={{ color: 'var(--text-secondary)' }}>
              Find a Tutor
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" style={{ color: 'var(--text-primary)' }}>
            {profile.name}
          </li>
        </ol>
      </nav>
      <TutorProfileClient profile={profile} similarTutors={similarTutors} />
    </>
  );
}
