'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

export function Services() {
  const { t } = useI18n();

  return (
    <section id="layanan" className="border-b border-black/10">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1160px] border-x border-black/10 sm:w-[calc(100%-24px)]">
        <Reveal className="border-b border-black/10 px-5 py-9 sm:px-6 sm:py-12">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('services.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 max-w-[720px] text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('services.title')}
          </h2>
          <p className="mt-3.5 max-w-[60ch] text-sm leading-[1.8] text-black/62">
            {t('services.description')}
          </p>
        </Reveal>
        <div className="reveal-stagger grid grid-cols-1 divide-y divide-black/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          <Reveal className="flex min-h-[270px] flex-col p-6">
            <span className="text-[9px] text-brand">
              01
            </span>
            <div className="mt-3.5 grid h-[34px] w-[34px] place-items-center border border-black/10">
              <svg aria-hidden="true" className="h-4 w-4 stroke-current stroke-[1.6]" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-globe2" />
              </svg>
            </div>
            <h3 className="mt-4 text-[22px] font-bold">
              {t('services.web.title')}
            </h3>
            <p className="mt-3.5 text-xs leading-[1.7] text-black/62">
              {t('services.web.description')}
            </p>
          </Reveal>
          <Reveal className="flex min-h-[270px] flex-col p-6" delay={90}>
            <span className="text-[9px] text-brand">
              02
            </span>
            <div className="mt-3.5 grid h-[34px] w-[34px] place-items-center border border-black/10">
              <svg aria-hidden="true" className="h-4 w-4 stroke-current stroke-[1.6]" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-desktop" />
              </svg>
            </div>
            <h3 className="mt-4 text-[22px] font-bold">
              {t('services.desktop.title')}
            </h3>
            <p className="mt-3.5 text-xs leading-[1.7] text-black/62">
              {t('services.desktop.description')}
            </p>
          </Reveal>
          <Reveal className="flex min-h-[270px] flex-col p-6" delay={180}>
            <span className="text-[9px] text-brand">
              03
            </span>
            <div className="mt-3.5 grid h-[34px] w-[34px] place-items-center border border-black/10">
              <svg aria-hidden="true" className="h-4 w-4 stroke-current stroke-[1.6]" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <use href="#i-mobile" />
              </svg>
            </div>
            <h3 className="mt-4 text-[22px] font-bold">
              {t('services.mobile.title')}
            </h3>
            <p className="mt-3.5 text-xs leading-[1.7] text-black/62">
              {t('services.mobile.description')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
