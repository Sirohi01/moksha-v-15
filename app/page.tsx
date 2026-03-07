import type { Metadata } from "next";
import homeDataRaw from "@/content/home.json";
import siteData from "@/content/site.json";
import HeroSection from "@/components/sections/HeroSection";
import MissionSection from "@/components/sections/MissionSection";
import ServicesSection from "@/components/sections/ServicesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import {
  ImpactSection,
  GalleryPreviewSection,
  TestimonialsSection,
  VolunteerSection,
  DonateSection,
} from "@/components/sections/HomeSections";
import type { HomeData } from "@/types/home";

const homeData = homeDataRaw as HomeData;

export const metadata: Metadata = {
  title: siteData.seo.defaultTitle,
  description: siteData.seo.defaultDescription,
};

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSection data={homeData.hero} />
      <MissionSection data={homeData.mission} />
      <ServicesSection data={homeData.services} />
      <HowItWorksSection data={homeData.howItWorks} />
      <ImpactSection data={homeData.impact} />
      <GalleryPreviewSection data={homeData.gallery} />
      <TestimonialsSection data={homeData.testimonials} />
      <VolunteerSection data={homeData.volunteer} />
      <DonateSection data={homeData.donate} />
    </div>
  );
}
