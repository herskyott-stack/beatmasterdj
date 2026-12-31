import { useLocation } from "@/lib/router-compat";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import VideoReels from "@/components/home/VideoReels";
import PromoSection, { PromoBanner } from "@/components/PromoSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import {
  Hero,
  ProofStrip,
  PlayedAt,
  BookJake,
  PeakMoment,
  DayFlow,
  Differentiators,
  WeddingPackages,
  Process,
  Gallery,
  CorporateBand,
  MentorshipTeaser,
  FAQ,
  FinalCTA,
  StickyBar,
} from "@/components/home/WeddingSections";

const Index = () => {
  const { hash } = useLocation();

  // Navbar links target /#packages, /#reviews etc. so they work from any
  // route. Once home, scroll to the anchored section (deferred a frame so
  // ScrollToTop's scroll-to-top on the route change does not override it).
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (!el) return;
    const frame = requestAnimationFrame(() => el.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <PromoBanner />
        <Hero />
        <ProofStrip />
        <PlayedAt />
        <BookJake />
        <PeakMoment />
        <VideoReels />
        <DayFlow />
        <Differentiators />
        <WeddingPackages />
        <TestimonialsSection />
        <Process />
        <Gallery />
        <CorporateBand />
        <MentorshipTeaser />
        <FAQ />
        <PromoSection />
        <FinalCTA />
        <ContactSection />
      </main>
      <Footer />
      <StickyBar />
    </div>
  );
};

export default Index;
