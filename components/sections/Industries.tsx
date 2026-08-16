'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

export function Industries() {
  const { t } = useI18n();

  return (
    <section className="border-b border-black/10 bg-black/[.015]">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1160px] border-x border-black/10 sm:w-[calc(100%-24px)]">
        <Reveal className="border-b border-black/10 px-5 py-9 sm:px-6 sm:py-12">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('industries.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 max-w-[760px] text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('industries.title')}
          </h2>
        </Reveal>
        <div className="reveal-stagger grid grid-cols-1 md:grid-cols-3">
          <Reveal className="flex min-h-[170px] flex-col justify-start border-b border-black/10 p-7 md:border-r">
            <svg aria-hidden="true" className="mb-[22px] h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-building2" />
            </svg>
            <h3 className="mb-2.5 text-base font-bold leading-tight">
              {t('industries.enterprise.title')}
            </h3>
            <p className="text-xs leading-[1.75] text-black/62">
              {t('industries.enterprise.description')}
            </p>
          </Reveal>
          <Reveal className="flex min-h-[170px] flex-col justify-start border-b border-black/10 p-7 md:border-r" delay={90}>
            <svg aria-hidden="true" className="mb-[22px] h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-rocket" />
            </svg>
            <h3 className="mb-2.5 text-base font-bold leading-tight">
              {t('industries.sme.title')}
            </h3>
            <p className="text-xs leading-[1.75] text-black/62">
              {t('industries.sme.description')}
            </p>
          </Reveal>
          <Reveal className="flex min-h-[170px] flex-col justify-start border-b border-black/10 p-7" delay={180}>
            <svg aria-hidden="true" className="mb-[22px] h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-landmark" />
            </svg>
            <h3 className="mb-2.5 text-base font-bold leading-tight">
              {t('industries.government.title')}
            </h3>
            <p className="text-xs leading-[1.75] text-black/62">
              {t('industries.government.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[170px] border-b border-black/10 p-6 md:border-b-0 md:border-r" delay={270}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-squareplus" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('industries.new_application.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('industries.new_application.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[170px] border-b border-black/10 p-6 md:border-b-0 md:border-r" delay={360}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-refreshcw" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('industries.modernization.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('industries.modernization.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[170px] p-6" delay={450}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-gitmerge" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('industries.integration.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('industries.integration.description')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
