import { Hero } from "@/components/sections/Hero";
import { ServicesTeaser } from "@/components/sections/ServicesTeaser";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesTeaser />
      <WhyUs />
      <Process />
      <About />
      <Services />
      <FeaturedProjects />
      <ContactCTA />
      <ContactSection />
    </>
  );
}
