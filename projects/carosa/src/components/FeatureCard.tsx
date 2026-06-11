"use client";

import React from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

interface FeatureCardProps {
  number: string;
  title: string;
  shortDesc: string;
  detailedOverview: string;
  capabilities: string[];
  businessValue: string[];
  index?: number;
}

export default function FeatureCard({
  number,
  title,
  shortDesc,
  detailedOverview,
  capabilities,
  businessValue,
  index = 0,
}: FeatureCardProps) {
  return (
    <Tilt
      tiltMaxAngleX={5}
      tiltMaxAngleY={5}
      perspective={1000}
      scale={1.015}
      transitionSpeed={800}
      gyroscope={false}
      className="w-full flex"
    >
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ 
          duration: 0.5, 
          ease: "easeOut",
          delay: (index % 3) * 0.08 
        }}
        whileTap={{ scale: 0.995 }}
        className="w-full relative overflow-hidden rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition-all duration-300 hover:border-brand-blue/30 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-brand-green/30"
      >
        {/* Decorative top gradient border */}
        <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-linear-to-r from-brand-blue to-brand-green" />

        {/* Card Header */}
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-brand-blue/10 text-xs font-bold text-brand-blue dark:bg-brand-green/10 dark:text-brand-green">
              {number}
            </span>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {title}
            </h3>
          </div>
        </div>

        {/* Short Description */}
        <p className="mb-2.5 text-xs font-bold text-black dark:text-zinc-200 italic">
          {shortDesc}
        </p>

        {/* Detailed Overview Box */}
        <div className="mb-2.5 rounded-lg bg-slate-50 p-2.5 dark:bg-zinc-850">
          <h4 className="mb-1 text-[10px] font-bold uppercase tracking-wider text-brand-blue dark:text-brand-green">
            Detailed Overview
          </h4>
          <p className="text-xs text-black dark:text-white font-medium leading-relaxed">
            {detailedOverview}
          </p>
        </div>

        {/* Capabilities and Business Value Grid */}
        <div className="grid gap-3 sm:grid-cols-2">
          {/* Key Capabilities */}
          <div>
            <h4 className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-blue dark:text-brand-green">
              Key Capabilities
            </h4>
            <ul className="space-y-1">
              {capabilities.map((cap, i) => (
                <li key={i} className="flex items-start gap-1.5 text-xs text-black dark:text-white font-medium">
                  <svg
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-blue dark:text-brand-green"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Value */}
          <div>
            <h4 className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-blue dark:text-brand-green">
              Business Value
            </h4>
            <ul className="space-y-1">
              {businessValue.map((val, i) => (
                <li key={i} className="flex items-start gap-1.5 text-xs text-black dark:text-white font-medium">
                  <svg
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </Tilt>
  );
}
