import Hero from "@/sections/Hero";
import Overview from "@/sections/Overview";
import Problem from "@/sections/Problem";
import Vision from "@/sections/Vision";
import Solution from "@/sections/Solution";
import BusinessControl from "@/sections/BusinessControl";
import Metrics from "@/sections/Metrics";
import Contribution from "@/sections/Contribution";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <main className="bg-[#f5f5f5] overflow-x-hidden">
      <Hero />
      <Overview />
      <Problem />
      <Vision />
      <Solution />
      <BusinessControl />
      <Metrics />
      <Contribution />
      <Contact />
    </main>
  );
}
