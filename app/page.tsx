import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Pillars } from "@/components/sections/Pillars";
import { Reach } from "@/components/sections/Reach";
import { Timeline } from "@/components/sections/Timeline";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Pillars />
        <Reach />
        <Timeline />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
