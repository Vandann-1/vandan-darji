import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { About } from "@/components/About";
import { SmarterWayBento } from "@/components/SmarterWayBento";
import { Services } from "@/components/Services";
import { TrustedFounders } from "@/components/TrustedFounders";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { FaqSection } from "@/components/FaqSection";
import { IdeaToLaunch } from "@/components/IdeaToLaunch";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Clients />
      <About />
      <SmarterWayBento />
      <Services />
      <TrustedFounders />
      <Experience />
      <Skills />
      <FaqSection />
      <IdeaToLaunch />
    </>
  );
}
