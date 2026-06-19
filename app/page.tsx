import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import TrustedBy from "@/components/TrustedBy";
import Stats from "@/components/Stats";
import Manifesto from "@/components/Manifesto";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import ClosingCTA from "@/components/ClosingCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <TrustedBy />
      <Stats />
      <Manifesto />
      <Services />
      <WhyUs />
      <ClosingCTA />
      <Contact />
      <Footer />
    </main>
  );
}
