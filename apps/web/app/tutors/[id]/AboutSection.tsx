'use client';

import type { TutorProfile } from './profileData';

function AboutItem({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: '0 0 8px' }}>
        {title}
      </h3>
      <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: 0 }}>
        {body}
      </p>
    </div>
  );
}

export function AboutSection({ profile }: { profile: TutorProfile }) {
  return (
    <section
      aria-labelledby="about-heading"
      style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
    >
      <h2
        id="about-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: 0 }}
      >
        About {profile.name.split(' ')[0]}
      </h2>
      <AboutItem title="Biography" body={profile.bio} />
      <AboutItem title="Teaching philosophy" body={profile.teachingPhilosophy} />
      <AboutItem title="Teaching style" body={profile.teachingStyle} />
      <AboutItem title="What to expect as a student" body={profile.studentExpectations} />
    </section>
  );
}
