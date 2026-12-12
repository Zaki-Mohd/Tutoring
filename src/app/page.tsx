import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SubjectsSection } from "@/components/SubjectsSection";
import { Interactive3DSection } from "@/components/Interactive3DSection";
import { LearnersAndAssignments } from "@/components/LearnersAndAssignments";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { PricingAndFaqSection } from "@/components/PricingAndFaqSection";
import { ContactSection } from "@/components/ContactSection";
import {
  FloatingWhatsAppButton,
  Footer,
} from "@/components/FooterAndFloatingWhatsApp";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      <main id="main-content" className="flex-1 overflow-x-hidden">
        <HeroSection />
        <AboutSection />
        <SubjectsSection />
        <Interactive3DSection />
        <LearnersAndAssignments />
        <HowItWorksSection />
        <PricingAndFaqSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
