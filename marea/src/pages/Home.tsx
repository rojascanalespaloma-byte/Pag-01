import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Context } from "@/components/sections/Context";
import { DesignSystem } from "@/components/sections/DesignSystem";
import { VisualProposals } from "@/components/sections/VisualProposals";
import { Instruments } from "@/components/sections/Instruments";
import { Repository } from "@/components/sections/Repository";
import { About } from "@/components/sections/About";

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground selection:bg-[#f97316] selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <Context />
        <DesignSystem />
        <VisualProposals />
        <Instruments />
        <Repository />
        <About />
      </main>
    </div>
  );
}
