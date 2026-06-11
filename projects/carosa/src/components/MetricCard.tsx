"use client";

import React from "react";
import { motion } from "framer-motion";

interface MetricCardProps {
  title: string;
  description: string;
  index: number;
}

export default function MetricCard({ title, description, index }: MetricCardProps) {
  // Split title: first word is dark, rest is blue
  const firstSpaceIndex = title.indexOf(" ");
  const firstPart = firstSpaceIndex !== -1 ? title.substring(0, firstSpaceIndex) : title;
  const secondPart = firstSpaceIndex !== -1 ? title.substring(firstSpaceIndex + 1) : "";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ 
        duration: 0.5, 
        ease: "easeOut",
        delay: index * 0.08 
      }}
      whileHover={{ 
        y: -3, 
        scale: 1.025 
      }}
      whileTap={{ scale: 0.995 }}
      className="group relative overflow-hidden rounded-2xl bg-slate-200/50 p-4.5 shadow-xs border border-transparent transition-all duration-300 hover:bg-white hover:shadow-md dark:bg-zinc-900/50 dark:hover:bg-zinc-800/80 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)] flex flex-col items-center justify-center text-center"
    >
      {/* Title */}
      <h4 className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-white mb-1.5 leading-tight select-none">
        {firstPart} <span className="text-[#243E9B] dark:text-brand-green">{secondPart}</span>
      </h4>

      {/* Description */}
      <p className="text-[13px] text-black dark:text-zinc-200 font-medium leading-relaxed max-w-xs">
        {description}
      </p>
    </motion.div>
  );
}
