import { MousePointer2, Palette, Shapes, Type, WandSparkles } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GlassCard, Section } from "./ui";

const palette = [
  { name: "Midnight", value: "#0A0436", className: "bg-ink" },
  { name: "Soft Blue", value: "#8EA7FF", className: "bg-cyan" },
  { name: "Violet", value: "#7C5CFF", className: "bg-mint" },
  { name: "Warm Gold", value: "#F5D06F", className: "bg-amber" }
];

const cards = [
  {
    icon: Type,
    title: "Typography",
    text: "Clean sans-serif hierarchy with strong section titles and readable product copy."
  },
  {
    icon: MousePointer2,
    title: "Buttons",
    text: "Rounded primary and secondary actions with clear contrast and hover movement."
  },
  {
    icon: Shapes,
    title: "Cards",
    text: "Glassmorphism surfaces with subtle borders, blur, and layered depth."
  },
  {
    icon: WandSparkles,
    title: "Icons",
    text: "Consistent line icons used to communicate product modules and actions."
  }
];

export default function DesignSystem() {
  return (
    <Section id="design-system">
      <SectionHeading
        eyebrow="Section 08"
        title="Design System"
        description="The interface language is polished, dark, and recruiter-friendly while staying practical for a real mobile product."
      />
      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <GlassCard className="h-full p-6">
            <div className="mb-6 flex items-center gap-3">
              <Palette className="h-6 w-6 text-cyan" />
              <h3 className="text-xl font-semibold text-white">Color Palette</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {palette.map((color) => (
                <div key={color.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className={`mb-4 h-24 rounded-xl border border-white/15 ${color.className}`} />
                  <p className="font-semibold text-white">{color.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{color.value}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.06}>
              <GlassCard className="h-full p-6">
                <card.icon className="mb-5 h-7 w-7 text-mint" />
                <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{card.text}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
