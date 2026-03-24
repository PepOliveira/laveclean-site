import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { HowItWorks } from "@/components/HowItWorks";
import { Services } from "@/components/Services";
import { Plans } from "@/components/Plans";
import { Differentials } from "@/components/Differentials";
import { Reviews } from "@/components/Reviews";
import { FAQ } from "@/components/FAQ";
import { Location } from "@/components/Location";
import { Contact } from "@/components/Contact";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Marquee />
      <About />
      <HowItWorks />
      <Services />
      <Plans />
      <Differentials />
      <Reviews />
      <FAQ />
      <Location />
      <Contact />
      
      <WhatsAppButton />
      <Footer />
    </main>
  );
}
