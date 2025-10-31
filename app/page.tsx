import { Navbar } from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import AboutSection from "@/components/about-section";
import ProjectCarousel from "@/components/project-carousel";
import TechnologiesSection from "@/components/technologies-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ProjectCarousel />
      <AboutSection />
      <TechnologiesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
