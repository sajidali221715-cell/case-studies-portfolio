"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  label: string;
  heading: string;
  highlight?: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  label,
  heading,
  highlight,
  align = "left",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`mb-5 flex flex-col ${isCenter ? "items-center text-center" : "items-start text-left"}`}
    >
      {/* Section Label */}
      <span className="text-xs font-bold tracking-widest text-brand-green uppercase mb-1.5">
        {label}
      </span>

      {/* Large Heading */}
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-brand-blue dark:text-white">
        {heading}
      </h2>

      {/* Slide-like Accent Divider */}
      <div className={`mt-1.5 mb-2.5 h-[2px] w-full max-w-md bg-brand-blue/30 dark:bg-brand-green/30 relative overflow-hidden`}>
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          style={{ originX: isCenter ? 0.5 : 0 }}
          className={`absolute top-0 h-full w-16 bg-brand-blue dark:bg-brand-green ${isCenter ? "left-1/2 -translate-x-1/2" : "left-0"}`} 
        />
      </div>

      {/* Highlight Text */}
      {highlight && (
        <p className="max-w-3xl text-xs sm:text-sm lg:text-base font-medium text-slate-700 dark:text-zinc-400 leading-relaxed">
          {highlight}
        </p>
      )}
    </motion.div>
  );
}
