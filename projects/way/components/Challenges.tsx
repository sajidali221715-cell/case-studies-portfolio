import { Lightbulb, Wrench } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GlassCard, Section } from "./ui";

const challenges = [
  "Creating clear user journeys across multiple product modules.",
  "Balancing mobile-first UI details with professional business presentation.",
  "Designing feature areas that can scale as real screenshots and data are added."
];

const solutions = [
  "Mapped the app around dashboard-first access and predictable action states.",
  "Used a restrained dark design system with strong hierarchy and readable spacing.",
  "Separated each case study area into reusable components for easy future editing."
];

const lessons = [
  "A real case study needs business value, not only visual screenshots.",
  "Reusable sections make portfolio projects easier to maintain and expand.",
  "Responsive tables and galleries are essential for recruiter-friendly review."
];

export default function Challenges() {
  return (
    <Section id="challenges">
      <SectionHeading
        eyebrow="Section 10"
        title="Challenges & Learnings"
        description="The build focused on presenting a real product story with clear constraints, decisions, and outcomes."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <GlassCard className="h-full p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <Wrench className="h-6 w-6 text-cyan" />
              <h3 className="text-2xl font-semibold text-white">Challenges</h3>
            </div>
            <ul className="space-y-4">
              {challenges.map((item) => (
                <li key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-slate-300">
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
        <Reveal delay={0.08}>
          <GlassCard className="h-full p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <Lightbulb className="h-6 w-6 text-mint" />
              <h3 className="text-2xl font-semibold text-white">Solutions</h3>
            </div>
            <ul className="space-y-4">
              {solutions.map((item) => (
                <li key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-slate-300">
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
      </div>
      <Reveal className="mt-5">
        <GlassCard className="p-6 md:p-8">
          <h3 className="text-2xl font-semibold text-white">Lessons Learned</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {lessons.map((lesson) => (
              <div key={lesson} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-7 text-slate-300">
                {lesson}
              </div>
            ))}
          </div>
        </GlassCard>
      </Reveal>
    </Section>
  );
}
