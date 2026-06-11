"use client";

import React from "react";
import { motion } from "framer-motion";

interface NestedListItem {
  title: string;
  items: string[];
}

interface ContributionItem {
  title: string;
  description: string;
}

interface ContentBlockProps {
  type: "nested-list" | "contribution";
  nestedList?: NestedListItem[];
  contributions?: ContributionItem[];
}

export default function ContentBlock({
  type,
  nestedList,
  contributions,
}: ContentBlockProps) {
  if (type === "nested-list" && nestedList) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {nestedList.map((block, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.08 }}
            whileHover={{ y: -5, scale: 1.015 }}
            whileTap={{ scale: 0.995 }}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-300 hover:border-brand-blue/30 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/50"
          >
            {/* Header with blue circle and white right arrow matching image 1 */}
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-xs">
                <svg
                  className="h-4.5 w-4.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-green transition-colors duration-300">
                {block.title}
              </h4>
            </div>

            {/* Sub-items list */}
            <ul className="space-y-2.5 border-t border-slate-100 pt-3 dark:border-zinc-800">
              {block.items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 text-sm text-slate-655 dark:text-zinc-400"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    );
  }

  if (type === "contribution" && contributions) {
    return (
      <div className="relative border-l border-slate-200 pl-4 space-y-3.5 dark:border-zinc-800">
        {contributions.map((item, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline node checkmark with Framer Motion pop-in */}
            <motion.span 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 300, damping: 15, delay: idx * 0.08 }}
              className="absolute -left-[23px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-slate-200 bg-white dark:border-zinc-850 dark:bg-zinc-900 transition-colors duration-300 group-hover:bg-brand-green group-hover:border-brand-green"
            >
              <span className="h-1.2 w-1.2 rounded-full bg-brand-blue dark:bg-zinc-400 group-hover:bg-white" />
            </motion.span>

            {/* Content box with slide & fade-in reveal */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.08 + 0.05 }}
            >
              {/* Contribution Title */}
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-0.5 group-hover:text-brand-blue dark:group-hover:text-brand-green transition-colors duration-300">
                {item.title}
              </h4>

              {/* Contribution Description */}
              <p className="text-[13px] text-black dark:text-zinc-200 font-medium leading-relaxed max-w-4xl">
                {item.description}
              </p>
            </motion.div>
          </div>
        ))}
      </div>
    );
  }

  return null;
}
