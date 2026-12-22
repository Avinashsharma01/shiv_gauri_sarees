import React from "react";
import { HeroShowcase } from "@/components/HeroShowcase";
import { CategoryShowcase } from "@/components/CategoryShowcase";
import { FeaturedCollectionsSection } from "@/components/FeaturedCollectionsSection";
import { WholesaleExperienceSection } from "@/components/WholesaleExperienceSection";
import { YouTubeCollectionsSection } from "@/components/YouTubeCollectionsSection";
import { FabricExplorerSection } from "@/components/FabricExplorerSection";
import { AboutBusinessSection } from "@/components/AboutBusinessSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroShowcase />
      <CategoryShowcase />
      <FeaturedCollectionsSection />
      <WholesaleExperienceSection />
      <YouTubeCollectionsSection />
      <FabricExplorerSection />
      <AboutBusinessSection />
      <ContactSection />
    </>
  );
}
