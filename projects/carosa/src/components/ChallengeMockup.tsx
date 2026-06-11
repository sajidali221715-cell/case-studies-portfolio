"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ChallengeMockup() {
  const screens = [
    {
      img: "/phone-screen-2.jpg",
      alt: "Carosa App Check Challan",
      yOffset: "lg:translate-y-2",
    },
    {
      img: "/phone-screen-1.jpg",
      alt: "Carosa App Home & Deals",
      yOffset: "lg:-translate-y-2",
    },
    {
      img: "/phone-screen-3.jpg",
      alt: "Carosa App Sidebar Navigation Menu",
      yOffset: "lg:translate-y-2",
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative w-full mx-auto py-2"
    >
      {/* Background glowing gradient circle to anchor the mockup */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-radial from-brand-blue/5 to-transparent rounded-full blur-3xl -z-10" />

      {/* Phones container - 3 columns centered */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-2xl mx-auto px-2 lg:px-0">
        {screens.map((screen, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 90, damping: 14, delay: idx * 0.1 }}
            whileHover={{ y: -8, scale: 1.025 }}
            className={`relative w-full aspect-[9/19.2] rounded-[1.6rem] border-[1.5px] border-slate-350 bg-zinc-950 p-[2px] shadow-sm sm:shadow-lg transition-all duration-500 hover:shadow-xl group ${screen.yOffset}`}
            style={{
              boxShadow: "0 15px 30px -10px rgba(15, 23, 42, 0.15), inset 0 0 3px rgba(255, 255, 255, 0.15)"
            }}
          >
            {/* Phone Screen Container (Rounded corners matching the outer frame) */}
            <div className="relative h-full w-full rounded-[1.4rem] overflow-hidden bg-zinc-950 flex flex-col">
              
              {/* iPhone Ear Speaker Grille (Subtle slit at the top bezel) */}
              <div className="absolute top-[2px] left-1/2 -translate-x-1/2 w-8 h-[1.5px] bg-zinc-800 rounded-full z-30" />
 
              {/* iPhone Dynamic Island (Slimmer and Professional) */}
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-7 sm:w-9 h-1 sm:h-1.5 bg-black rounded-full z-20" />
 
              {/* Status Bar spacing */}
              <div className="h-2 sm:h-2.5 bg-transparent z-10 w-full" />
 
              {/* Screen Screenshot Image */}
              <div className="flex-1 w-full h-full relative overflow-hidden rounded-b-[1.35rem]">
                <img
                  src={screen.img}
                  alt={screen.alt}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                
                {/* Glare Reflection overlay */}
                <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/5 to-white/10 opacity-50 pointer-events-none group-hover:opacity-35 transition-opacity duration-300" />
              </div>
            </div>
            
            {/* Side Metal Buttons (Left: Volume up/down, Right: Power) */}
            {/* Left Buttons */}
            <div className="absolute left-[-2px] top-12 w-[1.5px] h-4 bg-slate-300 rounded-r-sm" />
            <div className="absolute left-[-2px] top-18 w-[1.5px] h-6 bg-slate-300 rounded-r-sm" />
            <div className="absolute left-[-2px] top-26 w-[1.5px] h-6 bg-slate-300 rounded-r-sm" />
            
            {/* Right Button */}
            <div className="absolute right-[-2px] top-22 w-[1.5px] h-10 bg-slate-300 rounded-l-sm" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
