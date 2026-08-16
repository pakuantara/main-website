'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

export function Support() {
  const { t } = useI18n();

  return (
    <section id="dukungan" className="border-b border-black/10 bg-black/[.015]">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1160px] border-x border-black/10 sm:w-[calc(100%-24px)]">
        <Reveal className="border-b border-black/10 px-5 py-9 sm:px-6 sm:py-12">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('support.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 max-w-[720px] text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('support.title')}
          </h2>
          <p className="mt-3.5 max-w-[60ch] text-sm leading-[1.8] text-black/62">
            {t('support.description')}
          </p>
        </Reveal>
        <div className="reveal-stagger grid grid-cols-2 md:grid-cols-4
                 [&>*:nth-child(2n)]:border-l [&>*:nth-child(2n)]:border-black/10
                 [&>*:nth-child(n+3)]:border-t [&>*:nth-child(n+3)]:border-black/10
                 md:[&>*:not(:first-child)]:border-l md:[&>*:not(:first-child)]:border-black/10
                 md:[&>*:nth-child(n+3)]:border-t-0">
          <Reveal className="p-6">
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-bug" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('support.bugfix.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('support.bugfix.description')}
            </p>
          </Reveal>
          <Reveal className="p-6" delay={90}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-wrench" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('support.maintenance.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('support.maintenance.description')}
            </p>
          </Reveal>
          <Reveal className="p-6" delay={180}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-gauge" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('support.performance.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('support.performance.description')}
            </p>
          </Reveal>
          <Reveal className="p-6" delay={270}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-squarecode" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('support.feature.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('support.feature.description')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
