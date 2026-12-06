import Hero from "@/components/sections/Hero";
import Packages from "@/components/sections/Packages";
import Philosophy from "@/components/sections/Philosophy";
import TrustBar from "@/components/sections/TrustBar";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Philosophy />
      <Packages />
    </>
  );
}
