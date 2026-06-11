"use client";

import React from "react";
import { motion } from "framer-motion";

interface InfoCardProps {
  title: string;
  description?: string;
  type: "challenge" | "solution" | "vision";
  index?: number;
}

export default function InfoCard({ title, description, type, index = 0 }: InfoCardProps) {
  // Determine icon and style based on card type
  const getIcon = () => {
    switch (type) {
      case "challenge":
        return (
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-xs">
            {/* White Star icon matching slide challenge bullet */}
            <svg
              className="h-4 w-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          </div>
        );
      case "vision":
        return (
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-xs">
            {/* Arrow right in circle matching vision slide */}
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        );
      case "solution":
      default:
        return (
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-green text-white shadow-xs">
            {/* Checkmark icon for solutions */}
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="3"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        );
    }
  };

  const getBorderColor = () => {
    switch (type) {
      case "challenge":
        return "hover:border-brand-blue/30";
      case "solution":
        return "hover:border-brand-green/30";
      case "vision":
        return "hover:border-brand-blue/30";
    }
  };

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
        scale: 1.015 
      }}
      whileTap={{ scale: 0.995 }}
      className={`flex gap-3 rounded-lg border border-slate-200/80 bg-white p-3 shadow-xs transition-all duration-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40 ${getBorderColor()}`}
    >
      {getIcon()}
      <div className="flex-1">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
          {title}
        </h4>
        {description && (
          <p className="text-[13px] text-black dark:text-zinc-200 font-medium leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
