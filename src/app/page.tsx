// src/app/page.tsx
import {
  HeroSection,
  QuickCardsSection,
  AboutSection,
  ServicesSection,
  WhyChooseSection,
  HowItWorksSection,
  TestimonialsSection,
  AwardsSection,
  BlogSection,
  AppointmentSection,
} from "@/sections";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <QuickCardsSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <AwardsSection />
      <BlogSection />
      <AppointmentSection />
    </main>
  );
}
