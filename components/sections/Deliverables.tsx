'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

export function Deliverables() {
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
              {t('deliverables.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 max-w-[720px] text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('deliverables.title')}
          </h2>
          <p className="mt-3.5 max-w-[60ch] text-sm leading-[1.8] text-black/62">
            {t('deliverables.description')}
          </p>
        </Reveal>
        <div className="reveal-stagger grid grid-cols-2 md:grid-cols-3">
          <Reveal className="min-h-[190px] p-6">
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-search" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('deliverables.requirements.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('deliverables.requirements.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[190px] p-6 border-l border-black/10" delay={90}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-blocks" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('deliverables.design.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('deliverables.design.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[190px] p-6 border-t md:border-l md:border-t-0 border-black/10" delay={180}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-badgecheck" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('deliverables.qa.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('deliverables.qa.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[190px] p-6 border-l border-t md:border-l-0 border-black/10" delay={270}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-filetext" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('deliverables.documentation.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('deliverables.documentation.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[190px] p-6 border-t md:border-l border-black/10" delay={360}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-rocket" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('deliverables.deployment.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('deliverables.deployment.description')}
            </p>
          </Reveal>
          <Reveal className="min-h-[190px] p-6 border-l border-t border-black/10" delay={450}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-lifebuoy" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('deliverables.support.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('deliverables.support.description')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
