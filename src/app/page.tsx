import "./homepage.css";
import HeroBanner from "@/components/homepage/HeroBanner";
import CountersSection from "@/components/homepage/CountersSection";
import WhatWeBelieve from "@/components/homepage/WhatWeBelieve";
import ServicesSection from "@/components/homepage/ServicesSection";
import IndustryExpertise from "@/components/homepage/IndustryExpertise";
import ResultsSection from "@/components/homepage/ResultsSection";
import LedgerSection from "@/components/homepage/LedgerSection";
import CasesSection from "@/components/homepage/CasesSection";
import TestimonialsSection from "@/components/homepage/TestimonialsSection";
import TeamSection from "@/components/homepage/TeamSection";
import EntrepreneurialInitiatives from "@/components/homepage/EntrepreneurialInitiatives";
import EngagementScrollSection from "@/components/homepage/EngagementScrollSection";
import CareersSection from "@/components/homepage/CareersSection";
import ClientLogoMarquee from "@/components/homepage/ClientLogoMarquee";

export default function Home() {
  return (
    <>
      <HeroBanner />
      <CountersSection />
      <WhatWeBelieve />
      <ServicesSection />
      <IndustryExpertise />

      <LedgerSection />
      <CasesSection />
      <TestimonialsSection />
      <TeamSection />
      <EntrepreneurialInitiatives />
      <EngagementScrollSection />
      <CareersSection />
      <ClientLogoMarquee />
    </>
  );
}
