"use client";

import React from "react";
import { motion } from "framer-motion";

export default function PerformanceChart() {
  const bars = [
    { height: "18%" },
    { height: "32%" },
    { height: "48%" },
    { height: "62%" },
    { height: "78%" },
    { height: "95%" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="relative w-full max-w-md mx-auto aspect-[2.2] bg-white rounded-2xl p-3.5 shadow-md border border-slate-100 flex flex-col justify-between overflow-hidden dark:bg-zinc-900 dark:border-zinc-800"
    >
      {/* Background Radial Rings / Circles */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
        <div className="w-[150%] aspect-square rounded-full border-[2px] border-slate-900" />
        <div className="w-[120%] aspect-square rounded-full border-[2px] border-slate-900 absolute" />
        <div className="w-[90%] aspect-square rounded-full border-[2px] border-slate-900 absolute" />
        <div className="w-[60%] aspect-square rounded-full border-[2px] border-slate-900 absolute" />
      </div>

      {/* Grid Lines */}
      <div className="absolute inset-x-6 inset-y-12 flex flex-col justify-between pointer-events-none">
        <div className="border-t border-slate-100 dark:border-zinc-800/40 w-full" />
        <div className="border-t border-slate-100 dark:border-zinc-800/40 w-full" />
        <div className="border-t border-slate-100 dark:border-zinc-800/40 w-full" />
        <div className="border-t border-slate-100 dark:border-zinc-800/40 w-full" />
      </div>

      {/* Chart Canvas */}
      <div className="relative flex-1 w-full flex items-end justify-between px-4 mt-3 z-10">
        {/* Rising Red Bars */}
        {bars.map((bar, idx) => (
          <div key={idx} className="flex flex-col items-center w-[10%] h-full justify-end group">
            {/* The Bar */}
            <motion.div
              initial={{ height: "0%" }}
              whileInView={{ height: bar.height }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring", stiffness: 80, damping: 13, delay: idx * 0.08 }}
              className={`w-full rounded-t-sm transition-all duration-300 ${
                idx === bars.length - 1
                  ? "bg-red-600 shadow-[0_0_12px_rgba(220,38,38,0.4)]"
                  : "bg-red-500/25 group-hover:bg-red-500/40"
              }`}
            />
          </div>
        ))}

        {/* SVG overlay for the Red Growth Curve Line */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <motion.path
            d="M 5,90 Q 25,85 45,65 T 95,10"
            fill="none"
            stroke="#dc2626"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.4, ease: "easeInOut" }}
          />
        </svg>

        {/* Indicator Point on the final bar */}
        <motion.div 
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 12, delay: 1.1 }}
          className="absolute right-[11%] top-[8%] w-3 h-3 rounded-full bg-red-600 border-2 border-white shadow-[0_0_8px_rgba(220,38,38,0.6)] z-20" 
        />
      </div>
    </motion.div>
  );
}
