'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { DsButton, DsCard, DsIcon, DsInput, DsNavbar } from '@acadaim/design-system';
import { COUNTRIES, MARKETING_PATHS, SUBJECTS } from './data';

const NAV_LINKS = [
  { label: 'Subjects', href: MARKETING_PATHS.subjects },
  { label: 'Tutors', href: MARKETING_PATHS.tutors },
  { label: 'Reviews', href: MARKETING_PATHS.stories },
];

function HeroLogo() {
  return (
    <Link
      href={MARKETING_PATHS.home}
      style={{
        font: 'var(--text-h3)',
        color: '#fff',
        textDecoration: 'none',
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
      }}
    >
      Acadaim
    </Link>
  );
}

export function Hero() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('');
  const [country, setCountry] = useState('');

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Sprint 1.2 scope: no real search/filtering — this only takes the
    // visitor to the Featured Tutors section further down the page.
    router.push(MARKETING_PATHS.tutors);
  }

  return (
    // A <header> here (rather than <section>) is deliberate: it's a direct
    // child of <body> (see page.tsx), so it computes to the "banner" ARIA
    // landmark — the nav + hero introduction together form the page banner.
    <header style={{ position: 'relative', background: 'var(--primary-900)', overflow: 'hidden' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -160,
          right: -120,
          width: 520,
          height: 520,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37,99,235,0.28), transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: -200,
          left: -140,
          width: 480,
          height: 480,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16,185,129,0.16), transparent 70%)',
        }}
      />
      <div className="nav-desktop-only">
        <DsNavbar
          transparent
          logo={<HeroLogo />}
          links={NAV_LINKS}
          cta={
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <Link
                href={MARKETING_PATHS.login}
                style={{
                  font: 'var(--text-body-sm-medium)',
                  color: 'white',
                  textDecoration: 'none',
                }}
              >
                Log in
              </Link>
              <Link href={MARKETING_PATHS.trial} style={{ textDecoration: 'none' }}>
                <DsButton variant="accent" size="sm">
                  Book Trial
                </DsButton>
              </Link>
            </div>
          }
        />
      </div>
      <div className="nav-mobile-only">
        <DsNavbar
          transparent
          logo={<HeroLogo />}
          links={[]}
          cta={
            <Link href={MARKETING_PATHS.trial} style={{ textDecoration: 'none' }}>
              <DsButton variant="accent" size="sm">
                Book Trial
              </DsButton>
            </Link>
          }
        />
      </div>
      <div
        className="wrap hero-grid"
        style={{ position: 'relative', paddingTop: 168, paddingBottom: 112 }}
      >
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 12px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.14)',
              marginBottom: 28,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: 'var(--brand-accent)',
              }}
            />
            <span style={{ font: 'var(--text-caption)', color: 'rgba(255,255,255,0.85)' }}>
              Trusted by learners in 8 countries
            </span>
          </div>
          <h1
            className="hero-heading"
            style={{
              color: 'white',
              letterSpacing: 'var(--letter-spacing-tight)',
              margin: '0 0 24px',
            }}
          >
            Aim higher.
            <br />
            Learn smarter.
          </h1>
          <p
            style={{
              font: 'var(--text-body-lg)',
              color: 'var(--text-inverse-secondary)',
              maxWidth: 500,
              margin: '0 0 40px',
            }}
          >
            Premium 1-on-1 tutoring with verified experts, wherever you are. Built for students who
            want to achieve — and parents who need to trust.
          </p>

          <form
            role="search"
            aria-label="Search for a tutor"
            onSubmit={handleSearch}
            className="hero-search"
          >
            <div className="hero-search-field">
              <DsInput
                type="search"
                aria-label="Search tutors by name or keyword"
                placeholder="Search tutors…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="hero-search-field">
              <label
                htmlFor="hero-subject"
                style={{
                  position: 'absolute',
                  width: 1,
                  height: 1,
                  overflow: 'hidden',
                  clip: 'rect(0,0,0,0)',
                }}
              >
                Subject
              </label>
              <select
                id="hero-subject"
                className="hero-select"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="">Any subject</option>
                {SUBJECTS.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="hero-search-field">
              <label
                htmlFor="hero-country"
                style={{
                  position: 'absolute',
                  width: 1,
                  height: 1,
                  overflow: 'hidden',
                  clip: 'rect(0,0,0,0)',
                }}
              >
                Country
              </label>
              <select
                id="hero-country"
                className="hero-select"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              >
                <option value="">Any country</option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="hero-search-submit">
              <DsButton
                type="submit"
                variant="primary"
                size="md"
                icon={<DsIcon name="search" size={18} />}
              >
                Search
              </DsButton>
            </div>
          </form>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 32 }}>
            <Link href={MARKETING_PATHS.trial} style={{ textDecoration: 'none' }}>
              <DsButton
                variant="accent"
                size="lg"
                icon={<DsIcon name="arrow-right" size={18} />}
                iconPosition="right"
              >
                Book Free Trial
              </DsButton>
            </Link>
            <Link href={MARKETING_PATHS.subjects} style={{ textDecoration: 'none' }}>
              <DsButton
                variant="outline"
                size="lg"
                style={{
                  color: 'var(--text-inverse)',
                  borderColor: 'var(--border-inverse-subtle)',
                }}
              >
                Explore Subjects
              </DsButton>
            </Link>
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 36, flexWrap: 'wrap' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                font: 'var(--text-body-sm)',
                color: 'var(--text-inverse-secondary)',
              }}
            >
              <DsIcon name="check" size={16} color="var(--brand-accent)" />
              No payment for your first lesson
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                font: 'var(--text-body-sm)',
                color: 'var(--text-inverse-secondary)',
              }}
            >
              <DsIcon name="check" size={16} color="var(--brand-accent)" />
              Cancel anytime
            </span>
          </div>
        </div>
        <DsCard
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span style={{ font: 'var(--text-overline)', color: 'var(--secondary-200)' }}>
              NEXT LESSON
            </span>
            <span style={{ font: 'var(--text-h2)', color: 'white' }}>Calculus · Elena Petrova</span>
            <span style={{ font: 'var(--text-body-sm)', color: 'var(--text-inverse-secondary)' }}>
              Today, 4:00 PM — shared whiteboard, saved notes and recording included.
            </span>
          </div>
        </DsCard>
      </div>
    </header>
  );
}
