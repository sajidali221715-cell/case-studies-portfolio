"use client";

import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useMotionTemplate, useSpring } from "framer-motion";

const SLIDES = [
  {
    src: "/slide-1.jpg",
    alt: "Carosa Key Handover Workflow",
  },
  {
    src: "/slide-2.png",
    alt: "Secure Vehicle Ownership and Protection",
  },
  {
    src: "/hero-car.png",
    alt: "Carosa Car Commerce Platform Overview",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 90,
      damping: 14,
    },
  },
} as const;

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Spotlight Coordinates motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  // Magnetic Button Coordinates and Springs
  const buttonX = useMotionValue(0);
  const buttonY = useMotionValue(0);
  const buttonSpringX = useSpring(buttonX, { stiffness: 120, damping: 12 });
  const buttonSpringY = useSpring(buttonY, { stiffness: 120, damping: 12 });

  const handleButtonMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - (left + width / 2);
    const y = e.clientY - (top + height / 2);
    buttonX.set(x * 0.35);
    buttonY.set(y * 0.35);
  };

  const handleButtonMouseLeave = () => {
    buttonX.set(0);
    buttonY.set(0);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden flex lg:items-start items-center pt-20 lg:pt-24 pb-16 lg:pb-20 -mt-16 bg-mesh-gradient border-b border-slate-200/50 dark:border-zinc-900/50 group/hero"
    >
      {/* Interactive Mouse Spotlight Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/hero:opacity-100 transition-opacity duration-500 -z-10 hidden lg:block"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              450px circle at ${mouseX}px ${mouseY}px,
              rgba(142, 199, 62, 0.05),
              transparent 80%
            )
          `,
        }}
      />

      {/* Absolute background patterns */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-linear-to-tr from-brand-blue to-brand-green sm:left-[calc(50%-30rem)] sm:w-[72rem]"
          style={{
            clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Text & Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 flex flex-col items-start text-left space-y-5"
          >
            
            {/* Case Study Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-3 py-1 shadow-xs backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/85"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-blue dark:text-brand-green">
                Enterprise Case Study
              </span>
            </motion.div>

            {/* Heading with Mask reveal */}
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl flex flex-col gap-1 overflow-hidden">
              <span className="block overflow-hidden relative">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                  className="block text-brand-green"
                >
                  Carosa Car
                </motion.span>
              </span>
              <span className="block overflow-hidden relative">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
                  className="block text-brand-blue"
                >
                  Commerce Platform
                </motion.span>
              </span>
            </h1>

            {/* Bullet List Subheading */}
            <motion.p 
              variants={itemVariants}
              className="text-base sm:text-lg lg:text-xl font-semibold italic text-brand-blue dark:text-brand-green"
            >
              Buy • Sell • Finance • Manage Vehicles Seamlessly
            </motion.p>

            {/* Capsule highlighted pill */}
            <motion.div 
              variants={itemVariants}
              className="inline-block rounded-full bg-brand-green px-5 py-2 shadow-xs"
            >
              <span className="text-xs sm:text-sm lg:text-base font-extrabold text-white">
                Transforming Car Buying & Selling Experience Digitally
              </span>
            </motion.div>

            {/* Description */}
            <motion.p 
              variants={itemVariants}
              className="max-w-2xl text-sm lg:text-base text-slate-650 dark:text-zinc-350 leading-relaxed font-medium"
            >
              Carosa is a comprehensive Car Commerce Platform designed to transform the traditional vehicle buying and selling experience into a seamless digital journey. The platform brings together vehicle purchasing, selling, financing, ownership transfer, inspections, and related services under one ecosystem.
            </motion.p>

            {/* Action Button (Magnetic + Shiny reflection sweep) */}
            <motion.div variants={itemVariants} className="pt-1 flex flex-wrap gap-4">
              <motion.a
                href="#platform-overview"
                onMouseMove={handleButtonMouseMove}
                onMouseLeave={handleButtonMouseLeave}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="relative group/btn overflow-hidden inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-slate-800 transition-all duration-300 hover:shadow-lg dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
              >
                <motion.span 
                  style={{ x: buttonSpringX, y: buttonSpringY }}
                  className="flex items-center gap-1.5 pointer-events-none"
                >
                  Explore Case Study
                  <svg
                    className="h-3.5 w-3.5 animate-bounce"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </motion.span>
                
                {/* Shine Sweep Overlay */}
                <span className="absolute inset-0 block w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-[25deg] pointer-events-none -left-full group-hover/btn:left-[200%] transition-all duration-1000 ease-out" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column: Car Slider */}
          <div className="lg:col-span-6 relative flex flex-col justify-center items-center w-full">
            {/* Background design elements to anchor the image */}
            <div className="absolute -inset-4 bg-radial from-brand-blue/5 to-transparent rounded-full blur-2xl -z-10" />
            
            {/* Floating Slider Wrapper */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 80, damping: 15 }}
              className="relative w-full max-w-md lg:max-w-xl animate-float group/slider"
            >
              <div className="relative overflow-hidden w-full transition-all duration-300">
                <div 
                  className="flex transition-transform duration-700 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {SLIDES.map((slide, idx) => (
                    <div key={idx} className="w-full shrink-0 flex items-center justify-center min-h-[260px] sm:min-h-[320px] lg:min-h-[380px] px-2 select-none">
                      <motion.img
                        src={slide.src}
                        alt={slide.alt}
                        whileHover={{ scale: 1.025 }}
                        transition={{ duration: 0.3 }}
                        className="w-full h-auto max-h-[260px] sm:max-h-[320px] lg:max-h-[380px] object-contain transition-all duration-500 mix-blend-multiply dark:mix-blend-normal dark:bg-white/5 dark:rounded-2xl dark:p-2"
                      />
                    </div>
                  ))}
                </div>

                {/* Dot Indicators */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                  {SLIDES.map((_, idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                        currentSlide === idx 
                          ? "w-6 bg-brand-blue dark:bg-brand-green" 
                          : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-zinc-700 dark:hover:bg-zinc-600"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
            
            {/* 3D Floor Shadow */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="w-[75%] h-4 -mt-2 car-floor-shadow animate-shadow-scale" 
            />
          </div>

        </div>
      </div>
    </section>
  );
}
