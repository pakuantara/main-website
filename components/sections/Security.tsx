'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

export function Security() {
  const { t } = useI18n();

  return (
    <section id="keamanan" className="border-b border-black/10">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1160px] border-x border-black/10 sm:w-[calc(100%-24px)]">
        <Reveal className="border-b border-black/10 px-5 py-9 sm:px-6 sm:py-12">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('security.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 max-w-[820px] text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('security.title')}
          </h2>
          <p className="mt-3.5 max-w-[68ch] text-sm leading-[1.8] text-black/62">
            {t('security.description')}
          </p>
        </Reveal>
        <div className="reveal-stagger grid grid-cols-1 md:grid-cols-12">
          <Reveal className="p-6 md:col-span-3">
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-keyround" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('security.identity.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('security.identity.description')}
            </p>
          </Reveal>
          <Reveal className="border-t border-black/10 p-6 md:col-span-3 md:border-t-0 md:border-l" delay={90}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-database" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('security.data.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('security.data.description')}
            </p>
          </Reveal>
          <Reveal className="border-t border-black/10 p-6 md:col-span-3 md:border-t-0 md:border-l" delay={180}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-shieldcode" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('security.development.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('security.development.description')}
            </p>
          </Reveal>
          <Reveal className="border-t border-black/10 p-6 md:col-span-3 md:border-t-0 md:border-l" delay={270}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-databasebackup" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('security.logging.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('security.logging.description')}
            </p>
          </Reveal>
          <Reveal className="border-t border-black/10 p-6 md:col-span-4" delay={360}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-search" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('security.risk.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('security.risk.description')}
            </p>
          </Reveal>
          <Reveal className="border-t border-black/10 p-6 md:col-span-4 md:border-l" delay={450}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-filecheck2" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('security.evidence.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('security.evidence.description')}
            </p>
          </Reveal>
          <Reveal className="border-t border-black/10 p-6 md:col-span-4 md:border-l" delay={450}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-settings2" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('security.project_specific.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('security.project_specific.description')}
            </p>
          </Reveal>
        </div>
        <Reveal className="border-t border-b border-black/10 px-6 pb-6 pt-10">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('security.controls.eyebrow')}
            </span>
          </div>
          <h3 className="mt-3 text-[clamp(1.5rem,2.5vw,2rem)] font-bold leading-[1.1] tracking-[-.025em]">
            {t('security.controls.title')}
          </h3>
        </Reveal>
        <div className="reveal-stagger grid grid-cols-1 divide-y divide-black/10 md:grid-cols-4 md:divide-x md:divide-y-0">
          <Reveal className="p-6">
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-shieldcheck" />
            </svg>
            <h4 className="mb-2 mt-3.5 text-sm font-bold">
              {t('security.controls.access.title')}
            </h4>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('security.controls.access.description')}
            </p>
          </Reveal>
          <Reveal className="p-6" delay={90}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-database" />
            </svg>
            <h4 className="mb-2 mt-3.5 text-sm font-bold">
              {t('security.controls.data.title')}
            </h4>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('security.controls.data.description')}
            </p>
          </Reveal>
          <Reveal className="p-6" delay={180}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-keyround" />
            </svg>
            <h4 className="mb-2 mt-3.5 text-sm font-bold">
              {t('security.controls.auth.title')}
            </h4>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('security.controls.auth.description')}
            </p>
          </Reveal>
          <Reveal className="p-6" delay={270}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-databasebackup" />
            </svg>
            <h4 className="mb-2 mt-3.5 text-sm font-bold">
              {t('security.controls.backup.title')}
            </h4>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('security.controls.backup.description')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
