import { Bot, ChartNoAxesCombined, Languages, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GlassCard, Section } from "./ui";

const roadmap = [
  {
    icon: Bot,
    title: "AI Assistance",
    text: "Add smart recommendations and automated support for frequent user actions."
  },
  {
    icon: ChartNoAxesCombined,
    title: "Advanced Analytics",
    text: "Expand dashboards with deeper insights for users and administrators."
  },
  {
    icon: Languages,
    title: "Multi-language Support",
    text: "Improve accessibility for wider regional and international audiences."
  },
  {
    icon: ShieldCheck,
    title: "Enhanced Security",
    text: "Add stronger account protection, audit trails, and permission controls."
  }
];

export default function Roadmap() {
  return (
    <Section id="roadmap">
      <SectionHeading
        eyebrow="Section 13"
        title="Future Improvements"
        description="The roadmap focuses on features that can improve trust, usability, automation, and business intelligence."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {roadmap.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.06}>
            <GlassCard className="h-full p-6 transition hover:-translate-y-1 hover:border-mint/40">
              <item.icon className="mb-5 h-7 w-7 text-mint" />
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
