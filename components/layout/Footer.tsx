'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import type { TranslationKey } from '@/lib/i18n/dictionary';

const SOCIAL_LINKS = [
  { href: 'https://linkedin.com/company/pakuantara', label: 'LinkedIn PAKUANTARA', icon: '#i-linkedin' },
  { href: 'https://instagram.com/pakuantara', label: 'Instagram PAKUANTARA', icon: '#i-instagram' },
  { href: 'https://github.com/pakuantara', label: 'GitHub PAKUANTARA', icon: '#i-github' },
  { href: 'https://twitter.com/pakuantara', label: 'X / Twitter PAKUANTARA', icon: '#i-twitter' },
];

const NAV_COLUMN: Array<{ href: string; key: TranslationKey }> = [
  { href: '#tentang', key: 'nav.about' },
  { href: '#layanan', key: 'nav.services' },
  { href: '#solusi', key: 'nav.solutions' },
  { href: '#keamanan', key: 'nav.security' },
  { href: '#proses', key: 'footer.nav_process' },
];

const SERVICES_COLUMN: Array<{ href: string; key: TranslationKey }> = [
  { href: '#layanan', key: 'contact.type_web' },
  { href: '#layanan', key: 'contact.type_desktop' },
  { href: '#layanan', key: 'contact.type_mobile' },
  { href: '#dukungan', key: 'deliverables.support.title' },
  { href: '#keamanan', key: 'footer.nav_security_app' },
  { href: '#faq', key: 'nav.faq' },
];

function FooterColumnHeading({ i18nKey }: { i18nKey: TranslationKey }) {
  const { t } = useI18n();
  return (
    <h5 className="mb-2 text-[10px] md:text-[9px] font-bold uppercase tracking-[.12em] text-ink">
      <span className="text-brand mr-1">&#x2318;</span>
      <span>{t(i18nKey)}</span>
    </h5>
  );
}

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-18 border-t border-black/10 bg-white">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1160px] sm:w-[calc(100%-24px)]">
        <div className="grid grid-cols-1 gap-9 px-4 py-11 sm:grid-cols-[minmax(0,1fr)_repeat(2,minmax(140px,1fr))] md:grid-cols-[minmax(280px,1.6fr)_repeat(3,minmax(140px,1fr))] md:gap-14">
          <div className="min-w-0">
            <a href="#top" className="inline-flex items-center gap-2.5 text-inherit no-underline" aria-label={t('nav.home_aria_label')}>
              <span aria-hidden="true" className="grid h-8 w-8 place-items-center border border-black/14 text-base leading-none text-ink transition-colors hover:border-brand hover:text-brand">
                &#x2318;
              </span>
              <span className="text-[11px] font-bold tracking-[.12em] text-ink">
                PAKUANTARA
                <small className="mt-0.5 block text-[10px] md:text-[9px] font-normal uppercase tracking-[.06em] text-black/60">
                  {t('brand.tagline')}
                </small>
              </span>
            </a>
            <p className="mt-4 max-w-[430px] text-xs leading-[1.8] text-black/60">{t('footer.description')}</p>
            <div className="mt-4 flex gap-2">
              {SOCIAL_LINKS.map(({ href, label, icon }) => (
                <a
                  key={href}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-8 w-8 place-items-center border border-black/12 text-black/55 no-underline transition-colors hover:border-brand hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset"
                >
                  <svg aria-hidden="true" className="h-[15px] w-[15px] stroke-current stroke-[1.6]" fill="none">
                    <use href={icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <FooterColumnHeading i18nKey="footer.nav_heading" />
            <ul className="flex list-none flex-col gap-1 p-0">
              {NAV_COLUMN.map(({ href, key }) => (
                <li key={key}>
                  <a href={href} className="text-xs text-black/58 no-underline transition-colors hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset">
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <FooterColumnHeading i18nKey="nav.services" />
            <ul className="flex list-none flex-col gap-1 p-0">
              {SERVICES_COLUMN.map(({ href, key }) => (
                <li key={key}>
                  <a href={href} className="text-xs text-black/58 no-underline transition-colors hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset">
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <FooterColumnHeading i18nKey="nav.contact" />
            <ul className="mt-4.5 flex list-none flex-col gap-1 p-0">
              <li>
                <a href="mailto:contact@pakuantara.com" className="text-xs text-black/58 no-underline transition-colors hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset">
                  contact@pakuantara.com
                </a>
              </li>
              <li>
                <a href="tel:+628992560666" className="text-xs text-black/58 no-underline transition-colors hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset">
                  (+62) 899-256-0666
                </a>
              </li>
              <li>
                <a href="#kontak" className="text-xs text-black/58 no-underline transition-colors hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset">
                  Bandung, Indonesia
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-5 border-t border-black/10 px-4 py-5 sm:flex-row sm:items-center">
          <span className="text-[10px] md:text-[9px] leading-normal text-black/60">
            &copy; {year} PAKUANTARA. {t('footer.copyright_suffix')}
          </span>
          <div className="flex items-center gap-4.5">
            <a href="#" className="text-[10px] md:text-[9px] text-black/60 no-underline transition-colors hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset">
              {t('footer.privacy')}
            </a>
            <a href="#" className="text-[10px] md:text-[9px] text-black/60 no-underline transition-colors hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset">
              {t('footer.terms')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
