'use client';

import { DsButton, DsIcon } from '@acadaim/design-system';
import { useBookTrialCta } from './useBookTrialCta';
import { useSavedTutors } from './useSavedTutors';
import type { TutorProfile } from './profileData';

export function MobileStickyCta({ profile }: { profile: TutorProfile }) {
  const bookTrial = useBookTrialCta(profile.id);
  const { isSaved, toggleSave } = useSavedTutors();
  const saved = isSaved(profile.id);

  return (
    <div className="mobile-sticky-cta">
      <span style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
        ${profile.rate}
        <span style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>/hr</span>
      </span>
      <DsButton
        variant="ghost"
        size="lg"
        aria-label={saved ? 'Saved' : 'Save Tutor'}
        icon={<DsIcon name={saved ? 'bookmark-check' : 'bookmark'} size={20} />}
        onClick={() => toggleSave(profile.id)}
      />
      <DsButton variant="accent" size="lg" fullWidth onClick={bookTrial}>
        Book Trial Lesson
      </DsButton>
    </div>
  );
}
