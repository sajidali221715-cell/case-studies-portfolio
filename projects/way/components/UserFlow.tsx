import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Section } from "./ui";

const steps = [
  { title: "Splash", text: "Brand-first app entry that sets the product tone.", src: "/images/flow-splash.jpeg" },
  { title: "Onboarding", text: "The user understands the value of events, rewards, and talent discovery.", src: "/images/flow-onboarding.jpeg" },
  { title: "Login", text: "Secure sign-in starts with phone number and social options.", src: "/images/flow-login.jpeg" },
  { title: "OTP Verification", text: "A focused verification screen completes account access.", src: "/images/flow-otp.jpeg" },
  { title: "Talent Setup", text: "Users pick their talent category to personalize the app journey.", src: "/images/flow-talent.jpeg" }
];

function PhoneShot({ src, title }: { src: string; title: string }) {
  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[210px] overflow-hidden rounded-[2rem] border-[7px] border-slate-950 bg-slate-950 shadow-card">
      <Image
        src={src}
        alt={`${title} app screen`}
        fill
        sizes="210px"
        className="object-cover"
      />
    </div>
  );
}

export default function UserFlow() {
  return (
    <Section id="user-flow">
      <SectionHeading
        eyebrow="Section 06"
        title="User Flow"
        description="The journey is structured to move users from access to completion without unnecessary decisions."
      />
      <Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              <div className="glass h-full rounded-2xl p-4">
                <PhoneShot src={step.src} title={step.title} />
                <p className="mt-5 text-sm font-semibold text-cyan">Step {index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{step.text}</p>
              </div>
              {index < steps.length - 1 ? (
                <div className="mx-auto h-8 w-px bg-white/20 lg:absolute lg:right-[-12px] lg:top-[38%] lg:h-px lg:w-6" />
              ) : null}
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
