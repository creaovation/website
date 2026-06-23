/**
 * Creaovation Landing Page
 * Design: Structured Minimalism with Kinetic Accents
 * Inspired by Stacks.co UI/UX: bold typography, generous whitespace,
 * modular cards, pill-shaped CTAs, left-aligned content
 */

import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { WhatWeAreSection } from "@/components/WhatWeAreSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { ApproachSection } from "@/components/ApproachSection";
import { TechnologySection } from "@/components/TechnologySection";
import { VenturesSection } from "@/components/VenturesSection";
import { MissionSection } from "@/components/MissionSection";
import NewsCarousel from "@/components/NewsCarousel";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main>
        <HeroSection />
        <WhatWeAreSection />
        <IndustriesSection />
        <ApproachSection />
        <TechnologySection />
        <VenturesSection />
        <MissionSection />
        <NewsCarousel />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
