"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, MonitorSmartphone, Play, Images } from "lucide-react";
import Reveal from "./Reveal";

const stats = [
  ["Duration", "12 Weeks"],
  ["Role", "Product Developer"],
  ["Stack", "Next.js, TypeScript, Mobile APIs"]
];

export default function Hero() {
  return (
    <section className="relative min-h-screen px-4 pb-16 pt-8 md:px-8 md:pt-10">
      <nav className="section-shell flex items-center rounded-full bg-white/[0.04] px-4 py-3 backdrop-blur-xl">
        <a href="#" className="inline-flex items-center gap-3 text-sm font-semibold text-white">
          <Image
            src="/images/way-logo.jpeg"
            alt="Way logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover"
          />
          <span>Way</span>
        </a>
      </nav>

      <div className="section-shell grid min-h-[calc(100vh-96px)] items-center gap-12 py-12 lg:grid-cols-[1.04fr_0.96fr]">
        <Reveal>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-sm font-medium text-cyan">
            <MonitorSmartphone className="h-4 w-4" />
            Real Mobile Application Case Study
          </div>
          <p className="mb-4 text-sm uppercase tracking-[0.28em] text-slate-400">
            Product Case Study
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
            Way
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-medium text-cyan md:text-2xl">
            A scalable mobile product built to simplify user workflows and create measurable business value.
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            This case study documents the product strategy, design decisions, development approach, core features, and impact behind a real mobile application prepared for recruiters, clients, and portfolio reviews.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a className="inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-white" href="#demo">
              <Play className="h-4 w-4" />
              Live Demo
            </a>
            <a className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/30" href="#github">
              <Github className="h-4 w-4" />
              Github
            </a>
            <a className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/30" href="#gallery">
              <Images className="h-4 w-4" />
              View Screens
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {stats.map(([label, value]) => (
              <div key={label} className="glass rounded-2xl px-4 py-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
                <p className="mt-2 text-sm font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="absolute inset-8 rounded-full bg-cyan/20 blur-3xl" />
          <motion.div
            className="relative mx-auto aspect-[9/16] w-full max-w-[340px] rounded-[2.25rem] border border-white/20 bg-slate-950 p-3 shadow-glow"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative h-full overflow-hidden rounded-[1.8rem] border border-white/10 bg-slate-950">
              <Image
                src="/images/hero-profile-menu.jpeg"
                alt="Only Way mobile app profile menu screen"
                fill
                priority
                sizes="340px"
                className="object-cover"
              />
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
