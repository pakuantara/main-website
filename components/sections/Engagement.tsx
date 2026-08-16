'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

export function Engagement() {
  const { t } = useI18n();

  return (
    <section className="border-b border-black/10">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1160px] border-x border-black/10 sm:w-[calc(100%-24px)]">
        <Reveal className="border-b border-black/10 px-5 py-9 sm:px-6 sm:py-12">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('engagement.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 max-w-[760px] text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('engagement.title')}
          </h2>
        </Reveal>
        <div className="reveal-stagger grid grid-cols-1 md:grid-cols-3">
          <Reveal className="min-h-[170px] p-6">
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-target" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('engagement.fixed.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('engagement.fixed.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[170px] border-t border-black/10 p-6 md:border-l md:border-t-0" delay={90}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-users" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('engagement.dedicated.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('engagement.dedicated.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[170px] border-t border-black/10 p-6 md:border-l md:border-t-0" delay={180}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-handshake" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('engagement.partnership.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('engagement.partnership.description')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
