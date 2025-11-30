import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import SystemDiagram from "@/components/SystemDiagram";
import GrowthTimeline from "@/components/GrowthTimeline";
import OriginStory from "@/components/OriginStory";
import Outcomes from "@/components/Outcomes";
import ValueProps from "@/components/ValueProps";
import Offers from "@/components/Offers";
import FinalCTA from "@/components/FinalCTA";
import ProgressIndicator from "@/components/ProgressIndicator";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <ProgressIndicator />
      <Hero />
      <Problem />
      <SystemDiagram />
      <GrowthTimeline />
      <OriginStory />
      <Outcomes />
      <ValueProps />
      <Offers />
      <FinalCTA />
    </main>
  );
}
