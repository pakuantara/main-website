'use client';

import { useState, type FormEvent } from 'react';
import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

/**
 * The source page has no backend: submitting the form opens the visitor's
 * mail client with a pre-filled message via a `mailto:` link. That is
 * reproduced faithfully here. No API route or database has been invented
 * for this migration (see AUDIT.md / SECURITY.md "Known limitations").
 */
export function Contact() {
  const { t } = useI18n();
  const [status, setStatus] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const subject = t('contact.email_subject');
    const body = [
      `${t('contact.email_name')}: ${data.get('name')}`,
      `${t('contact.email_email')}: ${data.get('email')}`,
      `${t('contact.company_label')}: ${data.get('organization') || '-'}`,
      `${t('contact.type_label')}: ${data.get('type')}`,
      '',
      t('contact.email_requirements'),
      String(data.get('message') ?? ''),
    ].join('\n');

    setStatus(t('contact.status_opening_email'));
    window.location.href = `mailto:contact@pakuantara.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="kontak" className="border-b border-black/10 bg-black/[.015]">
      <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1160px] grid-cols-1 border-x border-black/10 sm:w-[calc(100%-24px)] lg:grid-cols-2">
        <Reveal className="min-w-0 border-b border-black/10 px-5 py-8 sm:px-6 sm:py-12 lg:border-b-0 lg:border-r">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              &#x2318;
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('contact.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 text-[clamp(1.9rem,3vw,2.6rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('contact.title')}
          </h2>
          <p className="mt-3.5 max-w-[46ch] text-sm leading-[1.8] text-black/62">
            {t('contact.description')}
          </p>
          <div className="mt-8 divide-y divide-black/10">
            <div className="flex items-start gap-3 py-4">
              <svg aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none stroke-current stroke-[1.6] text-brand">
                <use href="#i-atsign" />
              </svg>
              <div>
                <strong className="mb-1 block text-[10px] md:text-[9px] uppercase tracking-[.06em] text-black/65">
                  {t('contact.email_label')}
                </strong>
                <a
                  href="mailto:contact@pakuantara.com"
                  className="text-[13px] text-ink no-underline transition-colors hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset"
                >
                  contact@pakuantara.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 py-4">
              <svg aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none stroke-current stroke-[1.6] text-brand">
                <use href="#i-phonecall" />
              </svg>
              <div>
                <strong className="mb-1 block text-[10px] md:text-[9px] uppercase tracking-[.06em] text-black/65">
                  {t('contact.phone_label')}
                </strong>
                <a
                  href="tel:+628992560666"
                  className="text-[13px] text-ink no-underline transition-colors hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset"
                >
                  (+62) 899-256-0666
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 py-4">
              <svg aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none stroke-current stroke-[1.6] text-brand">
                <use href="#i-officebuilding" />
              </svg>
              <div>
                <strong className="mb-1 block text-[10px] md:text-[9px] uppercase tracking-[.06em] text-black/65">
                  {t('contact.studio_label')}
                </strong>
                <span className="text-[13px] text-ink">Bandung, Jawa Barat</span>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal className="min-w-0 px-5 pb-12 pt-10 sm:px-6">
          <form noValidate onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
              <div>
                <label htmlFor="fname" className="mb-2 block text-[10px] md:text-[9px] uppercase tracking-[.06em] text-black/65">
                  {t('contact.name_label')}
                </label>
                <input
                  id="fname"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="w-full border-0 border-b border-black/10 bg-transparent px-0.5 py-2 text-sm text-ink outline-none transition-colors focus:border-brand"
                />
              </div>
              <div>
                <label htmlFor="femail" className="mb-2 block text-[10px] md:text-[9px] uppercase tracking-[.06em] text-black/65">
                  {t('contact.email_label')}
                </label>
                <input
                  id="femail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full border-0 border-b border-black/10 bg-transparent px-0.5 py-2 text-sm text-ink outline-none transition-colors focus:border-brand"
                />
              </div>
              <div>
                <label htmlFor="forg" className="mb-2 block text-[10px] md:text-[9px] uppercase tracking-[.06em] text-black/65">
                  {t('contact.company_label')}
                </label>
                <input
                  id="forg"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  className="w-full border-0 border-b border-black/10 bg-transparent px-0.5 py-2 text-sm text-ink outline-none transition-colors focus:border-brand"
                />
              </div>
              <div>
                <label htmlFor="ftype" className="mb-2 block text-[10px] md:text-[9px] uppercase tracking-[.06em] text-black/65">
                  {t('contact.type_label')}
                </label>
                <select
                  id="ftype"
                  name="type"
                  className="w-full appearance-none border-0 border-b border-black/10 bg-transparent bg-[right_4px_center] bg-no-repeat px-0.5 py-2 text-sm text-ink outline-none transition-colors focus:border-brand bg-[url('data:image/svg+xml,%3Csvg_xmlns=%27http://www.w3.org/2000/svg%27_width=%2710%27_height=%276%27%3E%3Cpath_d=%27M0_0l5_6_5-6z%27_fill=%27%23777%27/%3E%3C/svg%3E')]"
                >
                  <option>{t('contact.type_web')}</option>
                  <option>{t('contact.type_desktop')}</option>
                  <option>{t('contact.type_mobile')}</option>
                  <option>{t('contact.type_other')}</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="fmsg" className="mb-2 block text-[10px] md:text-[9px] uppercase tracking-[.06em] text-black/65">
                  {t('contact.message_label')}
                </label>
                <textarea
                  id="fmsg"
                  name="message"
                  required
                  className="min-h-[96px] w-full resize-y border-0 border-b border-black/10 bg-transparent px-0.5 py-2 text-sm text-ink outline-none transition-colors focus:border-brand"
                  placeholder={t('contact.message_placeholder')}
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-1.5 rounded-full border border-transparent bg-brand px-5 py-3.5 text-[10px] font-bold tracking-[.04em] text-white transition-colors hover:bg-[#2323f5] focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
            >
              {t('contact.submit')}
            </button>
            <label className="mt-3.5 flex items-start gap-2.5 text-[10.5px] leading-[1.6] text-black/62">
              <input id="fconsent" name="consent" type="checkbox" required className="mt-0.5 accent-brand" />
              <span>{t('contact.consent')}</span>
            </label>
            <p className="mt-2.5 min-h-[14px] text-[10px] md:text-[9px] text-brand" role="status" aria-live="polite">
              {status}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
