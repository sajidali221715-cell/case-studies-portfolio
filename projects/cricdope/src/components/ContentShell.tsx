"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

export function ContentShell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`mx-auto min-h-screen w-full max-w-[1400px] px-4 pb-28 pt-5 text-[#11121A] sm:px-5 md:px-6 md:pb-12 md:pt-8 lg:px-8 xl:pt-10 ${className}`}
    >
      {children}
    </motion.div>
  );
}
