"use client";

import React from "react";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section id="get-in-touch" className="relative pt-0 pb-4 lg:pt-0 lg:pb-6 overflow-visible">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-96 bg-radial from-brand-blue/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Faint Background Car Watermark matching the reference image */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] dark:opacity-[0.03] -z-20">
        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          src="/hero-car.png"
          alt="Background Car Watermark"
          className="w-full max-w-[600px] h-auto object-contain"
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Header - Centered */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-2 mb-6"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight select-none">
            <span className="text-[#8EC73E]">Get In </span>
            <span className="text-red-600">Touch</span>
          </h2>
          
          {/* Centered Thin Divider */}
          <div className="h-[2px] w-full max-w-[200px] bg-[#243E9B] dark:bg-brand-green mx-auto" />
          
          {/* Sports Car Chevron Speed Accent - Centered */}
          <div className="flex justify-center gap-1.5 opacity-85 select-none pt-1">
            <div className="w-5 h-3 bg-[#243E9B]/25 dark:bg-brand-green/20 transform -skew-x-[25deg] rounded-[1px]" />
            <div className="w-5 h-3 bg-[#243E9B] dark:bg-brand-green transform -skew-x-[25deg] rounded-[1px]" />
            <div className="w-5 h-3 bg-[#243E9B] dark:bg-brand-green transform -skew-x-[25deg] rounded-[1px]" />
          </div>
        </motion.div>

        {/* Staggered Ribbon Banners */}
        <div className="space-y-2.5 max-w-2xl mx-auto mb-8 overflow-hidden">
          
          {/* Banner 1: Blue */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 15 }}
            className="w-full lg:w-[80%] py-2.5 px-8 text-center text-[11px] sm:text-xs font-bold text-slate-800 select-none shadow-xs transition-transform duration-300 hover:scale-[1.01]"
            style={{
              clipPath: "polygon(0% 0%, calc(100% - 16px) 0%, 100% 50%, calc(100% - 16px) 100%, 0% 100%, 16px 50%)",
              background: "linear-gradient(to right, #b2c8df, #d4ecdd)",
            }}
          >
            Let&apos;s Build Powerful Digital Solutions That Drive Real Impact
          </motion.div>

          {/* Banner 2: Green (Staggered Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 15, delay: 0.08 }}
            className="w-full lg:w-[80%] lg:ml-[10%] py-2.5 px-8 text-center text-[11px] sm:text-xs font-bold text-slate-900 select-none shadow-xs transition-transform duration-300 hover:scale-[1.01]"
            style={{
              clipPath: "polygon(0% 0%, calc(100% - 16px) 0%, 100% 50%, calc(100% - 16px) 100%, 0% 100%, 16px 50%)",
              background: "linear-gradient(to right, #8EC73E, #a5db55)",
            }}
          >
            Transform your ideas into scalable, high-performance digital products
          </motion.div>

          {/* Banner 3: Blue (Staggered Further Right) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 15, delay: 0.16 }}
            className="w-full lg:w-[80%] lg:ml-[20%] py-2.5 px-8 text-center text-[11px] sm:text-xs font-bold text-slate-800 select-none shadow-xs transition-transform duration-300 hover:scale-[1.01]"
            style={{
              clipPath: "polygon(0% 0%, calc(100% - 16px) 0%, 100% 50%, calc(100% - 16px) 100%, 0% 100%, 16px 50%)",
              background: "linear-gradient(to right, #b2c8df, #d4ecdd)",
            }}
          >
            Partner with Technogigz to create secure, future-ready platforms
          </motion.div>

        </div>

        {/* Contact Pills / Capsules */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 max-w-4xl mx-auto">
          
          {/* Email Pill */}
          <motion.a
            href="mailto:info@technogigz.com"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group w-full max-w-[220px] rounded-full border-2 border-[#243E9B] bg-slate-200/50 dark:bg-zinc-900/50 dark:border-brand-green/60 p-2.5 text-center shadow-xs transition-all duration-300 hover:bg-white hover:shadow-md"
          >
            <div className="text-[10px] text-slate-450 dark:text-zinc-500 font-bold uppercase select-none">
              Email
            </div>
            <div className="text-xs font-extrabold text-[#243E9B] dark:text-brand-green mt-0.5 break-all">
              info@technogigz.com
            </div>
          </motion.a>

          {/* Website Pill */}
          <motion.a
            href="https://www.technogigz.com"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.26 }}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group w-full max-w-[220px] rounded-full border-2 border-[#243E9B] bg-slate-200/50 dark:bg-zinc-900/50 dark:border-brand-green/60 p-2.5 text-center shadow-xs transition-all duration-300 hover:bg-white hover:shadow-md"
          >
            <div className="text-[10px] text-slate-450 dark:text-zinc-500 font-bold uppercase select-none">
              Website
            </div>
            <div className="text-xs font-extrabold text-[#243E9B] dark:text-brand-green mt-0.5">
              www.technogigz.com
            </div>
          </motion.a>

          {/* Call Pill */}
          <motion.a
            href="tel:+918448591473"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.32 }}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group w-full max-w-[220px] rounded-full border-2 border-[#243E9B] bg-slate-200/50 dark:bg-zinc-900/50 dark:border-brand-green/60 p-2.5 text-center shadow-xs transition-all duration-300 hover:bg-white hover:shadow-md"
          >
            <div className="text-[10px] text-slate-450 dark:text-zinc-500 font-bold uppercase select-none">
              Call us
            </div>
            <div className="text-xs font-extrabold text-[#243E9B] dark:text-brand-green mt-0.5">
              +91 8448591473
            </div>
          </motion.a>

        </div>

        {/* Footer Copyright Notice */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center text-[10px] text-slate-400 dark:text-zinc-500 font-medium select-none pt-4 mt-6 border-t border-slate-100 dark:border-zinc-800/60 max-w-3xl mx-auto"
        >
          &copy; {new Date().getFullYear()} Technogigz. All rights reserved. All content exact word-for-word from Carosa Case Study.
        </motion.div>

      </div>
    </section>
  );
}
