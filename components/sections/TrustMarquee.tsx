'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';
import type { TranslationKey } from '@/lib/i18n/dictionary';

const SECTORS: Array<{ key: TranslationKey; icon: string }> = [
  { key: 'trust.startup', icon: '#i-rocket' },
  { key: 'trust.sme', icon: '#i-store' },
  { key: 'trust.enterprise', icon: '#i-building2' },
  { key: 'trust.government', icon: '#i-landmark' },
  { key: 'trust.private', icon: '#i-briefcasebusiness' },
];

// The marquee animation shifts the track by exactly -25% (see
// tailwind.config: keyframes.marquee), so the content must consist of
// exactly 4 equal copies for the loop to be seamless -- matching the
// source page's 4 duplicated sets without hand-copying them.
const TRACK = [0, 1, 2, 3];

export function TrustMarquee() {
  const { t } = useI18n();

  return (
    <section aria-label={t('trust.aria_label')} className="border-b border-black/10">
      <div className="mx-auto flex w-[calc(100%-32px)] max-w-[1160px] flex-col gap-3.5 border-x border-black/10 px-6 py-[18px] sm:w-[calc(100%-24px)]">
        <div className="flex-nowrap flex flex-row gap-1">
          <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
            ⌘
          </Reveal>
          <Reveal as="span" className="section-eyebrow text-[9px] tracking-[.16em] text-black/65">
            {t('trust.label')}
          </Reveal>
        </div>
        <div className="overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max animate-marquee gap-9 motion-reduce:animate-none">
            {TRACK.map((setIndex) =>
              SECTORS.map(({ key, icon }) => (
                <span
                  key={`${setIndex}-${key}`}
                  aria-hidden={setIndex > 0 ? true : undefined}
                  className="flex items-center gap-2 whitespace-nowrap text-[9px] tracking-[.12em] text-black/62"
                >
                  <svg aria-hidden="true" className="h-[13px] w-[13px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <use href={icon} />
                  </svg>
                  {t(key)}
                </span>
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
