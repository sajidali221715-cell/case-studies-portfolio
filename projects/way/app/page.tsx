import Challenges from "@/components/Challenges";
import Conclusion from "@/components/Conclusion";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Overview from "@/components/Overview";
import Problem from "@/components/Problem";
import Results from "@/components/Results";
import Roadmap from "@/components/Roadmap";
import Solution from "@/components/Solution";
import TechStack from "@/components/TechStack";
import Timeline from "@/components/Timeline";
import UserFlow from "@/components/UserFlow";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-radial-grid">
      <Hero />
      <Overview />
      <Problem />
      <Solution />
      <Features />
      <UserFlow />
      <Gallery />
      <TechStack />
      <Challenges />
      <Results />
      <Timeline />
      <Roadmap />
      <Conclusion />
    </main>
  );
}
