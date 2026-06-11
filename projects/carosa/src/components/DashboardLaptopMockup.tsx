"use client";

import React from "react";
import { motion } from "framer-motion";

export default function DashboardLaptopMockup() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative w-full max-w-2xl mx-auto py-2 px-4 select-none overflow-visible"
    >
      {/* CSS Keyframe Animation for Auto-Scrolling */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scrollDashboard {
          0%, 8% { transform: translateY(0); }
          45%, 53% { transform: translateY(calc(-100% + 100cqh)); }
          92%, 100% { transform: translateY(0); }
        }
        .dashboard-scroll-img {
          animation: scrollDashboard 22s cubic-bezier(0.45, 0, 0.25, 1) infinite;
          will-change: transform;
        }
      `}} />

      {/* Background Glowing Ambient Circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-radial from-brand-blue/10 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* 3D Tilted Perspective Container */}
      <motion.div 
        whileHover={{ scale: 1.025 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="relative mx-auto"
        style={{
          perspective: "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Tilted Screen Wrapper */}
        <div
          className="relative origin-bottom transition-all duration-500"
          style={{
            transform: "rotateY(18deg) rotateX(10deg) skewY(-3deg)",
            boxShadow: "15px 20px 45px -10px rgba(15, 23, 42, 0.2)",
          }}
        >
          {/* Laptop Screen Bezel */}
          <div className="relative border-[8px] sm:border-[10px] border-slate-800 bg-[#0f172a] rounded-t-2xl p-[2px] shadow-2xl">
            
            {/* Front Camera dot */}
            <div className="absolute top-[3px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-slate-900 border border-slate-800 z-30" />
            
            {/* Screen Content Viewport (Aspect 16/10) */}
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-950 rounded-xs select-none" style={{ containerType: "size" }}>
              
              {/* Merged Dashboard Screenshot */}
              <img
                src="/admin-dashboard-figma-full.png"
                alt="Carosa Figma Admin Dashboard Mockup"
                className="absolute top-0 left-0 w-full h-auto object-cover object-top dashboard-scroll-img cursor-pointer hover:[animation-play-state:paused]"
                loading="lazy"
                title="Hover to pause scrolling"
              />

              {/* Glare Reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-60 pointer-events-none z-20" />
            </div>
          </div>
        </div>

        {/* Laptop Keyboard Base Deck */}
        <div
          className="relative h-[8px] sm:h-[10px] bg-gradient-to-b from-slate-300 to-slate-400 rounded-b-xl origin-top z-10"
          style={{
            width: "108%",
            marginLeft: "-4%",
            transform: "rotateY(18deg) rotateX(25deg) skewX(6deg)",
            boxShadow: "10px 15px 30px -5px rgba(15, 23, 42, 0.25), inset 0 2px 2px rgba(255, 255, 255, 0.6)",
          }}
        >
          {/* Display Lid Hinge connection line */}
          <div className="absolute top-0 inset-x-8 h-[2px] bg-slate-600/40" />

          {/* Opening Slit thumb notch */}
          <div className="absolute top-[1px] left-1/2 -translate-x-1/2 w-16 h-[2px] bg-slate-500 rounded-b-sm" />
        </div>

        {/* Base Drop Shadow */}
        <div
          className="h-[8px] rounded-full bg-slate-950/15 blur-[4px] pointer-events-none mx-auto"
          style={{
            width: "112%",
            marginLeft: "-6%",
            transform: "rotateY(18deg) translateY(4px) scaleY(0.5)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
