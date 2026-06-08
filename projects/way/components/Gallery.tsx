"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GlassCard, Section } from "./ui";

type Screen = {
  title: string;
  description: string;
  src: string;
};

const screens: Screen[] = [
  { title: "Login Page", description: "Secure sign-in with phone OTP and social login options.", src: "/images/screen1.jpeg" },
  { title: "Dashboard", description: "Primary product hub with featured events and wallet actions.", src: "/images/screen2.jpeg" },
  { title: "Profile", description: "Profile completion with user details and avatar upload.", src: "/images/screen3.jpeg" }
];

function ScreenFrame({ screen, large = false }: { screen: Screen; large?: boolean }) {
  return (
    <div className={`relative mx-auto overflow-hidden rounded-[2rem] border border-white/15 bg-slate-950 p-2 ${large ? "w-full max-w-[360px]" : "w-full max-w-[230px]"}`}>
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.6rem] bg-[linear-gradient(160deg,#0A0436,#120A4E_45%,#070226)]">
        <Image
          src={screen.src}
          alt={`${screen.title} app screenshot`}
          fill
          sizes={large ? "360px" : "230px"}
          className="object-cover"
        />
      </div>
    </div>
  );
}

export default function Gallery() {
  const [selected, setSelected] = useState<Screen | null>(null);

  return (
    <Section id="gallery">
      <SectionHeading
        eyebrow="Section 07"
        title="App Screen Gallery"
        description="The gallery is wired to local screenshot paths so real mobile screens can be dropped into the project without changing the component."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {screens.map((screen, index) => (
          <Reveal key={screen.src} delay={index * 0.05}>
            <button
              type="button"
              onClick={() => setSelected(screen)}
              className="group block h-full w-full text-left"
              aria-label={`Open ${screen.title}`}
            >
              <GlassCard className="h-full p-5 transition duration-300 group-hover:-translate-y-1 group-hover:border-cyan/40">
                <ScreenFrame screen={screen} />
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{screen.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{screen.description}</p>
                  </div>
                  <Maximize2 className="mt-1 h-5 w-5 shrink-0 text-cyan" />
                </div>
              </GlassCard>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="glass relative w-full max-w-4xl rounded-2xl p-5 md:p-8"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/15"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr]">
                <ScreenFrame screen={selected} large />
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan">Selected Screen</p>
                  <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">{selected.title}</h3>
                  <p className="mt-4 text-lg leading-8 text-slate-300">{selected.description}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Section>
  );
}
