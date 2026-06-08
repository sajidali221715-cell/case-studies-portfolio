"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Activity, GaugeCircle, TrendingUp, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GlassCard, Section } from "./ui";

const metrics = [
  { icon: Users, label: "Users", value: 2400, suffix: "+", detail: "Potential user capacity across primary workflows." },
  { icon: TrendingUp, label: "Transactions", value: 850, suffix: "+", detail: "Supported transaction-ready business interactions." },
  { icon: Activity, label: "Engagement", value: 78, suffix: "%", detail: "Improved task completion through a clearer mobile journey." },
  { icon: GaugeCircle, label: "Performance", value: 96, suffix: "%", detail: "Fast, responsive interface prepared for production review." }
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1600, bounce: 0 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => setDisplay(Math.round(latest)));
    return unsubscribe;
  }, [spring]);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Results() {
  return (
    <Section id="results">
      <SectionHeading
        eyebrow="Section 11"
        title="Results"
        description="The outcome is presented through portfolio-ready metrics that communicate product readiness, user value, and business potential."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <Reveal key={metric.label} delay={index * 0.06}>
            <GlassCard className="h-full p-6 transition hover:-translate-y-1 hover:border-cyan/40">
              <motion.div
                className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan/12 text-cyan"
                whileHover={{ rotate: 6, scale: 1.04 }}
              >
                <metric.icon className="h-6 w-6" />
              </motion.div>
              <p className="text-sm uppercase tracking-[0.18em] text-slate-400">{metric.label}</p>
              <p className="mt-3 text-4xl font-semibold text-white">
                <Counter value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-300">{metric.detail}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
