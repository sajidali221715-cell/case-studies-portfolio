"use client";

import React from "react";
import { motion } from "framer-motion";

interface PhoneProps {
  img: string;
  alt: string;
  style: React.CSSProperties;
  className?: string;
  index: number;
}

function Phone({ img, alt, style, className = "", index }: PhoneProps) {
  return (
    <motion.div
      style={style}
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 85, damping: 14, delay: index * 0.1 }}
      whileHover={{ y: -16, scale: 1.03, zIndex: 40 }}
      className={`absolute aspect-[9/19.5] rounded-[1.5rem] md:rounded-[2.2rem] border-[1.5px] border-slate-350 bg-zinc-950 p-[2px] md:p-[3px] shadow-lg transition-all duration-500 hover:shadow-2xl cursor-pointer ${className}`}
    >
      {/* Phone Screen Container */}
      <div className="relative h-full w-full rounded-[1.25rem] md:rounded-[1.85rem] overflow-hidden bg-zinc-950 flex flex-col">
        {/* iPhone Ear Speaker Grille */}
        <div className="absolute top-[2px] md:top-[3px] left-1/2 -translate-x-1/2 w-8 md:w-12 h-[1px] md:h-[2px] bg-zinc-800 rounded-full z-30" />

        {/* iPhone Dynamic Island */}
        <div className="absolute top-1 md:top-1.5 left-1/2 -translate-x-1/2 w-7 md:w-10 h-1 md:h-1.5 bg-black rounded-full z-20" />

        {/* Status Bar spacing */}
        <div className="h-2.5 md:h-3.5 bg-transparent z-10 w-full" />

        {/* Screen Screenshot Image */}
        <div className="flex-1 w-full h-full relative overflow-hidden rounded-b-[1.2rem] md:rounded-b-[1.8rem]">
          <img
            src={img}
            alt={alt}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
          {/* Glare Reflection overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-40 pointer-events-none group-hover:opacity-25 transition-opacity duration-350" />
        </div>
      </div>

      {/* Side Metal Buttons */}
      <div className="absolute left-[-2px] top-12 md:top-16 w-[1.5px] h-4 md:h-6 bg-slate-355 rounded-r-sm" />
      <div className="absolute left-[-2px] top-18 md:top-24 w-[1.5px] h-6 md:h-10 bg-slate-355 rounded-r-sm" />
      <div className="absolute left-[-2px] top-26 md:top-36 w-[1.5px] h-6 md:h-10 bg-slate-355 rounded-r-sm" />
      <div className="absolute right-[-2px] top-22 md:top-28 w-[1.5px] h-10 md:h-14 bg-slate-350 rounded-l-sm" />
    </motion.div>
  );
}

interface TabletProps {
  img: string;
  alt: string;
  style: React.CSSProperties;
  className?: string;
  index: number;
}

function Tablet({ img, alt, style, className = "", index }: TabletProps) {
  return (
    <motion.div
      style={style}
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 70, damping: 13, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.015, zIndex: 30 }}
      className={`absolute aspect-[16/10] rounded-[1.5rem] md:rounded-[2rem] border-[1.5px] border-slate-350 bg-zinc-950 p-[2px] md:p-[3.5px] shadow-xl transition-all duration-500 hover:shadow-2xl cursor-pointer ${className}`}
    >
      <div
        className="relative h-full w-full rounded-[1.25rem] md:rounded-[1.7rem] overflow-hidden bg-zinc-950 flex flex-col"
        style={{ containerType: "size" }}
      >
        {/* Screen Screenshot Image with Dynamic Scroll */}
        <div className="flex-1 w-full h-full relative overflow-hidden rounded-[1.2rem] md:rounded-[1.5rem]">
          <img
            src={img}
            alt={alt}
            className="absolute top-0 left-0 w-full h-auto object-cover object-top tablet-scroll-img cursor-pointer hover:[animation-play-state:paused]"
            loading="lazy"
          />
          {/* Glare Reflection overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-40 pointer-events-none group-hover:opacity-25 transition-opacity duration-350 z-20" />
        </div>
      </div>

      {/* Tablet Camera Dot */}
      <div className="absolute left-[8px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-slate-800 border border-slate-700 z-30" />
    </motion.div>
  );
}

export default function DeliveredMockup() {
  return (
    <div className="relative w-full mx-auto py-2 select-none overflow-visible">
      {/* CSS Keyframe Animation for Auto-Scrolling Tablet */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scrollTabletDashboard {
          0%, 8% { transform: translateY(0); }
          45%, 53% { transform: translateY(calc(-100% + 100cqh)); }
          92%, 100% { transform: translateY(0); }
        }
        .tablet-scroll-img {
          animation: scrollTabletDashboard 22s cubic-bezier(0.45, 0, 0.25, 1) infinite;
          will-change: transform;
        }
      `}} />

      {/* Background glowing gradient circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 bg-radial from-brand-blue/5 to-transparent rounded-full blur-3xl -z-20 pointer-events-none" />

      {/* Responsive Collage Canvas */}
      {/* On desktop (lg and up): Tablet and 2 phone screens overlapping collage */}
      <div className="hidden lg:block relative w-full aspect-[1.35] overflow-visible">
        {/* Tablet mockup placed in center back */}
        <Tablet
          img="/admin-dashboard-figma-full.png"
          alt="Carosa Admin Dashboard on Tablet"
          style={{
            top: "10%",
            left: "12%",
            width: "76%",
            zIndex: 10,
          }}
          index={0}
        />

        {/* Phone 1 (Sidebar menu, overlapping bottom-left of tablet) */}
        <Phone
          img="/phone-screen-2.jpg"
          alt="Carosa App Navigation Sidebar Menu"
          style={{
            top: "35%",
            left: "2%",
            width: "24%",
            zIndex: 20,
          }}
          index={1}
        />

        {/* Phone 2 (Home screen, overlapping bottom-right of tablet) */}
        <Phone
          img="/phone-screen-1.jpg"
          alt="Carosa App Home Screen"
          style={{
            top: "25%",
            left: "74%",
            width: "24%",
            zIndex: 20,
          }}
          index={2}
        />
      </div>

      {/* On mobile & tablet (under lg): Horizontal scrolling flex list of devices */}
      <div className="lg:hidden w-full overflow-x-auto no-scrollbar py-6 flex gap-6 snap-x snap-mandatory px-4">
        {/* Tablet mockup */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-[300px] shrink-0 snap-center relative aspect-[16/10] rounded-[1.5rem] border-[1.5px] border-slate-350 bg-zinc-950 p-[3.5px] shadow-lg group cursor-pointer" 
          style={{ containerType: "size" }}
        >
          <div className="relative h-full w-full rounded-[1.25rem] overflow-hidden bg-zinc-950 flex flex-col">
            <div className="flex-1 w-full h-full relative overflow-hidden rounded-[1.2rem]">
              <img
                src="/admin-dashboard-figma-full.png"
                alt="Carosa Admin Dashboard on Tablet"
                className="absolute top-0 left-0 w-full h-auto object-cover object-top tablet-scroll-img"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-40 pointer-events-none z-20" />
            </div>
          </div>
        </motion.div>

        {/* Phone 1 (Sidebar menu) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-56 shrink-0 snap-center relative aspect-[9/19.5] rounded-[1.8rem] border-[1.5px] border-slate-350 bg-zinc-950 p-[3px] shadow-lg group cursor-pointer"
        >
          <div className="relative h-full w-full rounded-[1.55rem] overflow-hidden bg-zinc-950 flex flex-col">
            <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-1.5 bg-black rounded-full z-20" />
            <div className="h-3.5 bg-transparent w-full" />
            <div className="flex-1 w-full h-full relative overflow-hidden rounded-b-[1.5rem]">
              <img
                src="/phone-screen-2.jpg"
                alt="Carosa App Sidebar Menu"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-40 pointer-events-none" />
            </div>
          </div>
        </motion.div>

        {/* Phone 2 (Home screen) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-56 shrink-0 snap-center relative aspect-[9/19.5] rounded-[1.8rem] border-[1.5px] border-slate-350 bg-zinc-950 p-[3px] shadow-lg group cursor-pointer"
        >
          <div className="relative h-full w-full rounded-[1.55rem] overflow-hidden bg-zinc-950 flex flex-col">
            <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-1.5 bg-black rounded-full z-20" />
            <div className="h-3.5 bg-transparent w-full" />
            <div className="flex-1 w-full h-full relative overflow-hidden rounded-b-[1.5rem]">
              <img
                src="/phone-screen-1.jpg"
                alt="Carosa App Home Screen"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-40 pointer-events-none" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Swipe prompt for mobile/tablet */}
      <div className="lg:hidden text-center text-xs text-slate-400 dark:text-zinc-500 mt-2 font-medium flex items-center justify-center gap-1.5 animate-pulse">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
        Swipe to view screens
      </div>
    </div>
  );
}
