import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import IntroductionSection from "./components/IntroductionSection";
import AboutSection from "./components/AboutSection";
import VisionSection from "./components/VisionSection";
import MissionSection from "./components/MissionSection";
import PortfolioSection from "./components/PortfolioSection";
import ContactSection from "./components/ContactSection";
import ThankYouSection from "./components/ThankYouSection";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ScrollReveal direction="up">
          <IntroductionSection />
        </ScrollReveal>
        <ScrollReveal direction="left" delay={100}>
          <AboutSection />
        </ScrollReveal>
        <ScrollReveal direction="right" delay={100}>
          <VisionSection />
        </ScrollReveal>
        <ScrollReveal direction="left" delay={100}>
          <MissionSection />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={150}>
          <PortfolioSection />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={100}>
          <ContactSection />
        </ScrollReveal>
        <ScrollReveal direction="fade" delay={150}>
          <ThankYouSection />
        </ScrollReveal>
      </main>
    </>
  );
}
