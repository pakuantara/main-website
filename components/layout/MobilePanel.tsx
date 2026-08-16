'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import type { TranslationKey } from '@/lib/i18n/dictionary';

const ITEMS: Array<{ href: string; icon: string; titleKey: TranslationKey; descKey: TranslationKey; borderRight: boolean }> = [
  { href: '#layanan', icon: '#i-globe2', titleKey: 'nav.services', descKey: 'nav.services_desc', borderRight: true },
  { href: '#solusi', icon: '#i-layers3', titleKey: 'nav.solutions', descKey: 'nav.solutions_desc', borderRight: false },
  { href: '#tentang', icon: '#i-users', titleKey: 'nav.about', descKey: 'nav.about_desc', borderRight: true },
  { href: '#proses', icon: '#i-workflow', titleKey: 'nav.process', descKey: 'nav.process_desc', borderRight: false },
  { href: '#keamanan', icon: '#i-shieldcheck', titleKey: 'nav.security', descKey: 'nav.security_desc', borderRight: true },
  { href: '#faq', icon: '#i-circlehelp', titleKey: 'nav.faq', descKey: 'nav.faq_desc', borderRight: false },
];

interface MobilePanelProps {
  open: boolean;
  onNavigate: () => void;
}

export function MobilePanel({ open, onNavigate }: MobilePanelProps) {
  const { t } = useI18n();

  return (
    <div
      id="mobile-panel"
      className={`fixed inset-x-0 top-[68px] z-40 flex flex-col border-b border-transparent bg-white/80 backdrop-blur-xl transition-all duration-200 ease-out lg:hidden ${
        open ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-2 opacity-0 pointer-events-none'
      }`}
    >
      <div className="grid grid-cols-2">
        {ITEMS.map(({ href, icon, titleKey, descKey, borderRight }) => (
          <a
            key={href}
            href={href}
            onClick={onNavigate}
            className={`mobile-link flex min-h-[112px] flex-col justify-between border-b bg-white/30 p-[18px] text-inherit no-underline transition-colors hover:bg-white/60 hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset ${
              borderRight ? 'border-r border-black/10' : 'border-black/10'
            }`}
          >
            <svg aria-hidden="true" className="h-5 w-5 stroke-current stroke-[1.5] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href={icon} />
            </svg>
            <span className="mt-3.5 block text-[10px] font-bold uppercase tracking-[.08em]">{t(titleKey)}</span>
            <span className="mt-1 block text-[10px] leading-normal text-black/60">{t(descKey)}</span>
          </a>
        ))}
        <a
          href="#kontak"
          onClick={onNavigate}
          className="mobile-link kontak-cta col-span-2 flex min-h-[64px] items-center justify-between gap-4 border-b border-black/10 px-[18px] py-4 text-white no-underline transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-inset"
        >
          <span className="flex items-center gap-2.5">
            <svg aria-hidden="true" className="h-[18px] w-[18px] stroke-current stroke-[1.5]" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-mail" />
            </svg>
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[.08em]">{t('nav.contact')}</span>
              <span className="mt-0.5 block text-[10px] opacity-70">{t('nav.contact_desc')}</span>
            </span>
          </span>
          <svg aria-hidden="true" className="h-[18px] w-[18px] stroke-current stroke-[1.5]" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <use href="#i-arrow-right" />
          </svg>
        </a>
      </div>
    </div>
  );
}
