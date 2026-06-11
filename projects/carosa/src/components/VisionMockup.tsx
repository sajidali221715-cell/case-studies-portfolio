"use client";

import React from "react";
import { motion } from "framer-motion";

interface PhoneProps {
  img: string;
  alt: string;
  style: React.CSSProperties;
  className?: string;
  isLarge?: boolean;
  index: number;
}

function Phone({ img, alt, style, className = "", isLarge = false, index }: PhoneProps) {
  return (
    <motion.div
      style={style}
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 75, damping: 13, delay: index * 0.08 }}
      whileHover={{ y: -16, scale: 1.03, zIndex: 50 }}
      className={`absolute aspect-[9/19.5] rounded-[1.8rem] md:rounded-[2.2rem] border-[1.5px] border-slate-350 bg-zinc-950 p-[2px] md:p-[3px] shadow-lg transition-all duration-500 hover:shadow-2xl group cursor-pointer ${className}`}
    >
      {/* Phone Screen Container */}
      <div className="relative h-full w-full rounded-[1.55rem] md:rounded-[1.85rem] overflow-hidden bg-zinc-950 flex flex-col">
        {/* iPhone Ear Speaker Grille */}
        <div className="absolute top-[2px] md:top-[3px] left-1/2 -translate-x-1/2 w-8 md:w-12 h-[1px] md:h-[2px] bg-zinc-800 rounded-full z-30" />

        {/* iPhone Dynamic Island (Slimmer and Professional) */}
        <div className="absolute top-1 md:top-1.5 left-1/2 -translate-x-1/2 w-7 md:w-10 h-1 md:h-1.5 bg-black rounded-full z-20" />

        {/* Status Bar spacing */}
        <div className="h-2.5 md:h-3.5 bg-transparent z-10 w-full" />

        {/* Screen Screenshot Image */}
        <div className="flex-1 w-full h-full relative overflow-hidden rounded-b-[1.5rem] md:rounded-b-[1.8rem]">
          <img
            src={img}
            alt={alt}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />

          {/* Glare Reflection overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-40 pointer-events-none group-hover:opacity-25 transition-opacity duration-355" />
        </div>
      </div>

      {/* Side Metal Buttons */}
      {/* Left Buttons (Volume keys) */}
      <div className="absolute left-[-2px] top-12 md:top-16 w-[1.5px] h-4 md:h-6 bg-slate-350 rounded-r-sm" />
      <div className="absolute left-[-2px] top-18 md:top-24 w-[1.5px] h-6 md:h-10 bg-slate-355 rounded-r-sm" />
      <div className="absolute left-[-2px] top-26 md:top-36 w-[1.5px] h-6 md:h-10 bg-slate-355 rounded-r-sm" />

      {/* Right Button (Power key) */}
      <div className="absolute right-[-2px] top-22 md:top-28 w-[1.5px] h-10 md:h-14 bg-slate-350 rounded-l-sm" />
    </motion.div>
  );
}

export default function VisionMockup() {
  const screens = [
    {
      img: "/vision-screen-find-car.jpg",
      alt: "Carosa App Home & Categories",
      style: {
        top: "2%",
        left: "0%",
        width: "26%",
        zIndex: 10,
      },
    },
    {
      img: "/phone-screen-4.jpg",
      alt: "Carosa App Pre-Delivery Inspection",
      style: {
        top: "22%",
        left: "16%",
        width: "26%",
        zIndex: 5,
      },
    },
    {
      img: "/vision-screen-challan.jpg",
      alt: "Carosa App Check Challan",
      style: {
        top: "44%",
        left: "0%",
        width: "26%",
        zIndex: 10,
      },
    },
    {
      img: "/vision-screen-sell-form.jpg",
      alt: "Carosa App Sell Car Form",
      style: {
        top: "-8%",
        left: "34%",
        width: "26%",
        zIndex: 5,
      },
    },
    {
      img: "/vision-screen-scrap.jpg",
      alt: "Carosa App Scrap Car Program",
      style: {
        top: "22%",
        left: "34%",
        width: "26%",
        zIndex: 10,
      },
    },
    {
      img: "/vision-screen-home-launch.jpg",
      alt: "Carosa App Home Deals & Launch Offer",
      style: {
        top: "52%",
        left: "34%",
        width: "26%",
        zIndex: 5,
      },
    },
    {
      img: "/vision-screen-home.jpg",
      alt: "Carosa App Perfect Car Onboarding",
      style: {
        top: "6%",
        left: "64%",
        width: "30%",
        zIndex: 20,
      },
      isLarge: true,
    },
  ];

  return (
    <div className="relative w-full mx-auto py-2 select-none overflow-visible">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 bg-radial from-brand-blue/5 to-transparent rounded-full blur-3xl -z-20 pointer-events-none" />

      {/* Main Collage Canvas (Responsive behavior) */}
      {/* On desktop (lg and up): 7-phone overlapping absolute collage */}
      <div className="hidden lg:block relative w-full aspect-[1.25] overflow-visible">
        {screens.map((screen, idx) => (
          <Phone
            key={idx}
            img={screen.img}
            alt={screen.alt}
            style={screen.style}
            isLarge={screen.isLarge}
            index={idx}
          />
        ))}
        {/* Soft bottom edge fade gradient overlay */}
        <div className="absolute bottom-[-10%] left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-zinc-950 to-transparent z-30 pointer-events-none" />
      </div>

      {/* On mobile & tablet (under lg): simplified interactive horizontal swiper/flex grid to avoid clutter */}
      <div className="lg:hidden w-full overflow-x-auto no-scrollbar py-6 flex gap-4 snap-x snap-mandatory px-4">
        {screens.map((screen, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            whileHover={{ scale: 1.015 }}
            className="w-64 shrink-0 snap-center relative aspect-[9/19.5] rounded-[2rem] border-[1.5px] border-slate-350 bg-zinc-950 p-[3px] shadow-lg group cursor-pointer"
          >
            <div className="relative h-full w-full rounded-[1.7rem] overflow-hidden bg-zinc-950 flex flex-col">
              {/* Dynamic island pill */}
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-1.5 bg-black rounded-full z-20" />
              <div className="h-3.5 bg-transparent w-full" />
              <div className="flex-1 w-full h-full relative overflow-hidden rounded-b-[1.65rem]">
                <img
                  src={screen.img}
                  alt={screen.alt}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-40 pointer-events-none" />
              </div>
            </div>
          </motion.div>
        ))}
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
