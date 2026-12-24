import {
  AboutSection,
  CompanyInfoSection,
  ContactSection,
  HeroSection,
  LeadershipSection,
  ProjectPortfolioSection,
  ServicesSection,
  VisionMissionSection,
  WhyChooseUsSection
} from '@/components/sections';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <VisionMissionSection />
        <ProjectPortfolioSection />
        <LeadershipSection />
        <CompanyInfoSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
