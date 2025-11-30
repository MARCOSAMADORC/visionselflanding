import { useState } from "react";
import { Header } from "@/components/landing/Header";
import { StickyBanner } from "@/components/landing/StickyBanner";
import { Hero } from "@/components/landing/Hero";
import { DiagnosticQuiz } from "@/components/landing/DiagnosticQuiz";
import { FeatureShowcase } from "@/components/landing/FeatureShowcase";
import { BookSection } from "@/components/landing/BookSection";
import { CommunityGallery } from "@/components/landing/CommunityGallery";
import { ExperiencesSection } from "@/components/landing/ExperiencesSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { Footer } from "@/components/landing/Footer";
import { AuthModal } from "@/components/AuthModal";

interface LandingPageProps {
  onLogin?: () => void;
}

export function LandingPage({ onLogin }: LandingPageProps) {
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const handleAuthSuccess = () => {
    onLogin?.();
  };

  return (
    <div className="min-h-screen">
      <StickyBanner onClaim={() => setAuthModalOpen(true)} />
      <Header
        onLogin={() => setAuthModalOpen(true)}
        onBookAccess={() => {
          const bookSection = document.getElementById("libro");
          bookSection?.scrollIntoView({ behavior: "smooth" });
        }}
      />
      
      <main>
        <Hero
          onGetStarted={() => setAuthModalOpen(true)}
          onLearnMore={() => {
            const metodoSection = document.getElementById("metodo");
            metodoSection?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <DiagnosticQuiz onSelect={() => setAuthModalOpen(true)} />
        <FeatureShowcase onTryFeature={() => setAuthModalOpen(true)} />
        <BookSection />
        <CommunityGallery />
        <PricingSection onSelectPlan={() => setAuthModalOpen(true)} />
        <ExperiencesSection />
      </main>

      <Footer />

      <AuthModal
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
