import { ClipboardList, Code2, Palette, Rocket, Search, TestTube2 } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Section } from "./ui";

const steps = [
  { icon: Search, title: "Research", text: "User goals, business requirements, and competitor patterns were reviewed." },
  { icon: ClipboardList, title: "Planning", text: "Core modules, feature priorities, and release scope were organized." },
  { icon: Palette, title: "Design", text: "Mobile-first layouts, visual hierarchy, and reusable UI patterns were defined." },
  { icon: Code2, title: "Development", text: "The product interface and supporting architecture were implemented." },
  { icon: TestTube2, title: "Testing", text: "Responsive behavior, flows, and core presentation quality were validated." },
  { icon: Rocket, title: "Deployment", text: "The case study was prepared for hosting, review, and portfolio sharing." }
];

export default function Timeline() {
  return (
    <Section id="timeline">
      <SectionHeading
        eyebrow="Section 12"
        title="Project Timeline"
        description="A clear timeline explains how the product moved from discovery to delivery."
      />
      <div className="relative">
        <div className="absolute left-6 top-0 hidden h-full w-px bg-white/12 md:block" />
        <div className="space-y-5">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.04}>
              <div className="grid gap-4 md:grid-cols-[72px_1fr]">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/30 bg-cyan/12 text-cyan">
                  <step.icon className="h-6 w-6" />
                </div>
                <div className="glass rounded-2xl p-5">
                  <p className="text-sm font-semibold text-cyan">Phase {index + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
