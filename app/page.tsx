import CTA from "@/components/sections/CTA";
import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import Packages from "@/components/sections/Packages";
import Philosophy from "@/components/sections/Philosophy";
import Testimonials from "@/components/sections/Testimonials";
import TrustBar from "@/components/sections/TrustBar";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Philosophy />
      <Packages />
      <Gallery />
      <Testimonials />
      <CTA />
    </>
  );
}
