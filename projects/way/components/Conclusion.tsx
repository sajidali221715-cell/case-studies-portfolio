import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import { GlassCard, Section } from "./ui";

const impact = [
  "Presented a real mobile application as a complete product story.",
  "Connected product features with business value and user outcomes.",
  "Built a scalable portfolio page using modern Next.js architecture."
];

export default function Conclusion() {
  return (
    <Section id="conclusion" className="pb-24">
      <Reveal>
        <GlassCard className="overflow-hidden p-6 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-cyan">
                Section 14
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
                Conclusion
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                The project achieved a polished, professional case study for a real mobile application. It communicates the product problem, solution, feature depth, technical choices, and measurable value in a format suitable for recruiters, clients, internships, and portfolio reviews.
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                From a technical perspective, the page is component-driven, responsive, SEO-friendly, and ready for real screenshots, live links, and updated project data.
              </p>
              <a
                href="#gallery"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-cyan"
              >
                Review Screens
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="space-y-4">
              {impact.map((item) => (
                <div key={item} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" />
                  <p className="leading-7 text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </Reveal>
    </Section>
  );
}
