import { Hero } from '@/components/sections/Hero';
import { TrustMarquee } from '@/components/sections/TrustMarquee';
import { About } from '@/components/sections/About';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Services } from '@/components/sections/Services';
import { Solutions } from '@/components/sections/Solutions';
import { TechStack } from '@/components/sections/TechStack';
import { Industries } from '@/components/sections/Industries';
import { Security } from '@/components/sections/Security';
import { Workflow } from '@/components/sections/Workflow';
import { Testing } from '@/components/sections/Testing';
import { Deliverables } from '@/components/sections/Deliverables';
import { Engagement } from '@/components/sections/Engagement';
import { Support } from '@/components/sections/Support';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';
import { CtaBand } from '@/components/sections/CtaBand';

export default function HomePage() {
  return (
    <main id="top">
      <Hero />
      <TrustMarquee />
      <About />
      <WhyChooseUs />
      <Services />
      <Solutions />
      <TechStack />
      <Industries />
      <Security />
      <Workflow />
      <Testing />
      <Deliverables />
      <Engagement />
      <Support />
      <Faq />
      <Contact />
      <CtaBand />
    </main>
  );
}
