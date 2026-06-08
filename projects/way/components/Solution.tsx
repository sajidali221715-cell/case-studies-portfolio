import { Bell, CreditCard, Gauge, UserCheck } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GlassCard, Section } from "./ui";

const features = [
  {
    icon: UserCheck,
    title: "Guided Onboarding",
    text: "A clear entry flow helps users register, authenticate, and reach their dashboard with minimal confusion."
  },
  {
    icon: Gauge,
    title: "Central Dashboard",
    text: "Important actions, activity, and progress indicators are grouped into one operational hub."
  },
  {
    icon: Bell,
    title: "Real-time Updates",
    text: "Notifications keep users informed about actions, approvals, status changes, and important events."
  },
  {
    icon: CreditCard,
    title: "Transaction Flow",
    text: "Payment-ready architecture supports safer commercial activity and future monetization."
  }
];

export default function Solution() {
  return (
    <Section id="solution">
      <SectionHeading
        eyebrow="Section 04"
        title="Solution"
        description="The application solves the core problem by combining structured onboarding, status visibility, feature access, and business-ready workflows inside a single mobile experience."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {features.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 0.07}>
            <GlassCard className="flex h-full gap-5 p-6 transition hover:-translate-y-1 hover:border-mint/40">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint/12 text-mint">
                <feature.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{feature.text}</p>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
