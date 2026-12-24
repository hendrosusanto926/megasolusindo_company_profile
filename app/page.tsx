import {
  AboutSection,
  HeroSection,
  ProjectPortfolioSection,
  ServicesSection,
  VisionMissionSection,
  WhyChooseUsSection
} from '@/components/sections';
import { HomePartnerLogosSection } from '@/components/home-partner-logos';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <HomePartnerLogosSection />
        <AboutSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <VisionMissionSection />
        <ProjectPortfolioSection />
      </main>
      <SiteFooter />
    </>
  );
}
