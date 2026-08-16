'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';
import { AsciiGlobeCanvas } from '@/components/ui/AsciiGlobeCanvas';

export function CtaBand() {
  const { t } = useI18n();

  return (
    <section className="cta-ascii-band relative overflow-hidden bg-brand text-white" data-header-theme="dark">
      <div className="pointer-events-none absolute inset-y-0 right-[-4%] z-[1] flex w-[min(62vw,760px)] items-center justify-end overflow-visible opacity-[.55] [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,.25)_18%,#000_42%)] max-md:right-[-28%] max-md:w-[115vw] max-md:opacity-[.45] max-md:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,.2)_20%,#000_45%)]" aria-hidden="true">
        <AsciiGlobeCanvas />
      </div>
      <div className="mx-auto relative z-[2] w-[calc(100%-32px)] max-w-[1160px] sm:w-[calc(100%-24px)]">
        <Reveal className="min-w-0 px-5 py-8 sm:px-6 sm:py-12">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-white/65 text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-white/100">
              {t('cta.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold leading-[.95] tracking-[-.03em]">
            {t('cta.title')}
          </h2>
          <p className="mt-7 mb-7 max-w-[60ch] text-sm leading-[1.7] text-white/75">
            {t('cta.description')}
          </p>
          <div className="mt-6.5 flex flex-wrap gap-2.5">
            <a href="#kontak" className="inline-flex items-center gap-1.5 rounded-full border border-transparent bg-black px-5 py-3 text-[10px] font-bold tracking-[.04em] text-white no-underline transition-colors hover:bg-white hover:text-brand focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand">
              {t('cta.button')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
