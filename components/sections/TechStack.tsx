'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

export function TechStack() {
  const { t } = useI18n();

  return (
    <section id="dibangun" className="border-b border-black/10">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1160px] sm:w-[calc(100%-24px)] border-x border-black/10">
        <Reveal className="border-b border-black/10 px-5 py-9 sm:px-6 sm:py-12">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('stack.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 max-w-[760px] text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('stack.title')}
          </h2>
          <p className="mt-3.5 max-w-[60ch] text-sm leading-[1.8] text-black/62">
            {t('stack.description')}
          </p>
        </Reveal>
        <div className="reveal-stagger grid grid-cols-2 md:grid-cols-3">
          <Reveal className="min-h-[170px] p-6 border-b border-r border-black/10">
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-briefcasebusiness" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('stack.business.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('stack.business.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[170px] p-6 border-b border-black/10 md:border-r" delay={90}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-layoutdashboard" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('stack.platforms.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('stack.platforms.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[170px] p-6 border-b border-r border-black/10 md:border-r-0" delay={180}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-paneltop" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('stack.portals.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('stack.portals.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[170px] p-6 border-b border-black/10 md:border-b-0 md:border-r" delay={270}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-cloudcog" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('stack.saas.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('stack.saas.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[170px] p-6 border-r border-black/10" delay={360}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-cable" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('stack.integration.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('stack.integration.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[170px] p-6" delay={450}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-refreshcw" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('stack.modernization.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('stack.modernization.description')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
