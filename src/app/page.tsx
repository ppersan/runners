import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import Format from "@/components/Format";
import SpeedTrap from "@/components/SpeedTrap";
import PostRace from "@/components/PostRace";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <main>
        <Hero />
        <Format />
        <SpeedTrap />
        <PostRace />
        <CTA />
      </main>
    </>
  );
}
