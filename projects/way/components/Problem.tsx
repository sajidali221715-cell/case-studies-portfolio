import { AlertTriangle, BriefcaseBusiness, CircleOff, ShieldAlert } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GlassCard, Section } from "./ui";

const items = [
  {
    icon: AlertTriangle,
    title: "Problem",
    text: "Users needed a reliable mobile experience that reduced manual effort and made key actions faster to complete."
  },
  {
    icon: ShieldAlert,
    title: "Challenges",
    text: "The product required secure flows, responsive UI behavior, clean onboarding, and scalable feature organization."
  },
  {
    icon: CircleOff,
    title: "Pain Points",
    text: "Disconnected tasks, slow updates, unclear status visibility, and inconsistent communication created friction."
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Need",
    text: "The app needed to improve operational clarity while presenting a professional, trustworthy digital product."
  }
];

export default function Problem() {
  return (
    <Section id="problem">
      <SectionHeading
        eyebrow="Section 03"
        title="Problem Statement"
        description="The product started from a practical business requirement: make repeated mobile workflows simpler, clearer, and easier to manage."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.06}>
            <GlassCard className="h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan/40">
              <item.icon className="mb-5 h-7 w-7 text-cyan" />
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
