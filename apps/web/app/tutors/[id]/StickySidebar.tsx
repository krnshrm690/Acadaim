'use client';

import { DsButton, DsCard, DsIcon } from '@acadaim/design-system';
import { useBookTrialCta } from './useBookTrialCta';
import { useSavedTutors } from './useSavedTutors';
import type { TutorProfile } from './profileData';

export function StickySidebar({ profile }: { profile: TutorProfile }) {
  const bookTrial = useBookTrialCta(profile.id);
  const { isSaved, toggleSave } = useSavedTutors();
  const saved = isSaved(profile.id);

  return (
    <div className="sticky-sidebar" style={{ position: 'sticky', top: 24 }}>
      <DsCard>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <span style={{ font: 'var(--text-h2)', color: 'var(--text-primary)' }}>
              ${profile.rate}
            </span>
            <span style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)' }}>/hr</span>
          </div>

          <DsButton variant="accent" size="lg" fullWidth onClick={bookTrial}>
            Book Trial Lesson
          </DsButton>

          <DsButton
            variant="outline"
            size="lg"
            fullWidth
            disabled
            icon={<DsIcon name="message-circle" size={18} />}
          >
            Message Tutor
          </DsButton>

          <DsButton
            variant="ghost"
            size="lg"
            fullWidth
            icon={<DsIcon name={saved ? 'bookmark-check' : 'bookmark'} size={18} />}
            onClick={() => toggleSave(profile.id)}
          >
            {saved ? 'Saved' : 'Save Tutor'}
          </DsButton>

          <p style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)', margin: 0 }}>
            Messaging is coming soon. Book a trial lesson to get started.
          </p>
        </div>
      </DsCard>
    </div>
  );
}
