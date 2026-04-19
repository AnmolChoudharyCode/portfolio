import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import IntroductionSection from "./components/IntroductionSection";
import AboutSection from "./components/AboutSection";
import VisionSection from "./components/VisionSection";
import MissionSection from "./components/MissionSection";
import PortfolioSection from "./components/PortfolioSection";
import ContactSection from "./components/ContactSection";
import ThankYouSection from "./components/ThankYouSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <IntroductionSection />
        <AboutSection />
        <VisionSection />
        <MissionSection />
        <PortfolioSection />
        <ContactSection />
        <ThankYouSection />
      </main>
    </>
  );
}
