import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import './globals.css';
import { I18nProvider } from '@/components/providers/I18nProvider';
import { IconSprite } from '@/components/ui/IconSprite';
import { PageLoader } from '@/components/ui/PageLoader';
import { NoiseOverlay } from '@/components/ui/NoiseOverlay';
import {
  organizationJsonLd,
  websiteJsonLd,
  webPageJsonLd,
  servicesJsonLd,
  faqJsonLd,
} from '@/lib/structured-data';

const SITE_URL = 'https://pakuantara.com';
const TITLE = 'PAKUANTARA | Studio Pengembangan Aplikasi Web, Desktop & Mobile';
const DESCRIPTION =
  'PAKUANTARA merancang dan membangun aplikasi web, desktop, dan mobile untuk startup, UMKM, enterprise, hingga instansi pemerintah. Rekayasa perangkat lunak yang terukur, aman, dan siap bertumbuh.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'jasa pembuatan aplikasi web',
    'jasa aplikasi mobile',
    'jasa aplikasi desktop',
    'software house Indonesia',
    'pengembangan sistem',
    'PAKUANTARA',
  ],
  authors: [{ name: 'PAKUANTARA' }],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    siteName: 'PAKUANTARA',
    title: TITLE,
    description:
      'Rekayasa perangkat lunak yang terukur, aman, dan siap bertumbuh untuk startup, UMKM, enterprise, dan instansi pemerintah.',
    url: SITE_URL,
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description:
      'Rekayasa perangkat lunak yang terukur, aman, dan siap bertumbuh untuk startup, UMKM, enterprise, dan instansi pemerintah.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0000db',
};

const jsonLdBlocks = [organizationJsonLd, websiteJsonLd, webPageJsonLd, servicesJsonLd, faqJsonLd];

/**
 * Root layout: owns <html>/<body> and only the chrome that truly belongs
 * on every route (icon sprite defs used throughout, page loader, noise
 * overlay, and the i18n context). Header/Footer/BackToTop live in
 * app/(site)/layout.tsx instead, so standalone routes -- currently just
 * app/not-found.tsx -- render without them.
 */
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Set by proxy.ts on every request; forwarded to Next's own inline
  // scripts automatically per Next.js's documented nonce-CSP pattern, and
  // applied explicitly below to our JSON-LD tags.
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <html lang="id" className="scroll-smooth">
      <head>
        {jsonLdBlocks.map((block, index) => (
          // Structured data is static, trusted, build-time JSON authored in
          // this repo (lib/structured-data.ts) -- never user input -- so
          // this is the one accepted use of dangerouslySetInnerHTML, scoped
          // to a single <script type="application/ld+json"> tag per block,
          // and covered by the request's CSP nonce.
          <script
            key={index}
            type="application/ld+json"
            nonce={nonce}
            dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
          />
        ))}
      </head>
      <body className="m-0 bg-white text-ink font-sans antialiased selection:bg-brand selection:text-white">
        <I18nProvider>
          <PageLoader />
          <NoiseOverlay />
          <IconSprite />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
