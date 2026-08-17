import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/layout/BackToTop';

/**
 * Site chrome for the marketing pages: Header, page content, Footer,
 * BackToTop. Routes outside this group (app/not-found.tsx) render under
 * the root layout only, without any of this.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <BackToTop />
    </>
  );
}
