"use client";

import React, { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import HeroSection from "@/components/HeroSection";
import SectionHeader from "@/components/SectionHeader";
import FeatureCard from "@/components/FeatureCard";
import InfoCard from "@/components/InfoCard";
import MetricCard from "@/components/MetricCard";
import ContentBlock from "@/components/ContentBlock";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import CTASection from "@/components/CTASection";
import ChallengeMockup from "@/components/ChallengeMockup";
import VisionMockup from "@/components/VisionMockup";
import DashboardLaptopMockup from "@/components/DashboardLaptopMockup";
import DeliveredMockup from "@/components/DeliveredMockup";
import PerformanceChart from "@/components/PerformanceChart";

// Data mapping for Platform Overview features
const FEATURES = [
  {
    number: "1",
    title: "Buy Cars",
    shortDesc: "Browse, compare, and purchase verified vehicles.",
    detailedOverview:
      "The Buy Cars module enables users to discover vehicles through a user-friendly marketplace. Buyers can browse vehicle listings, compare specifications, review vehicle information, and make informed purchasing decisions.",
    capabilities: [
      "Verified vehicle listings",
      "Vehicle comparison functionality",
      "Detailed vehicle specifications",
      "Easy search and filtering",
      "Transparent buying process",
    ],
    businessValue: [
      "Reduces search effort",
      "Improves buying confidence",
      "Simplifies vehicle discovery",
    ],
  },
  {
    number: "2",
    title: "Sell Cars",
    shortDesc: "List vehicles, get inspections, and receive best offers.",
    detailedOverview:
      "The Sell Cars module allows vehicle owners to quickly list their vehicles and connect with potential buyers. Vehicle inspections help establish trust while offer management ensures sellers receive competitive pricing.",
    capabilities: [
      "Vehicle listing creation",
      "Vehicle inspection scheduling",
      "Offer management",
      "Buyer communication",
      "Sale tracking",
    ],
    businessValue: [
      "Faster vehicle sales",
      "Better price discovery",
      "Increased seller confidence",
    ],
  },
  {
    number: "3",
    title: "Finance",
    shortDesc: "Easy loan approvals with integrated EMI options.",
    detailedOverview:
      "Carosa integrates vehicle financing directly into the platform, enabling customers to apply for loans, evaluate EMI plans, and receive financing support without leaving the ecosystem.",
    capabilities: [
      "Loan application management",
      "EMI calculations",
      "Financing workflows",
      "Approval processing",
      "Financial assistance",
    ],
    businessValue: [
      "Simplified financing journey",
      "Faster approvals",
      "Improved affordability",
    ],
  },
  {
    number: "4",
    title: "Test Drive",
    shortDesc: "Schedule test drives with token-based booking.",
    detailedOverview:
      "Users can book test drives directly through the platform using a token-based scheduling system, ensuring efficient appointment management and better customer convenience.",
    capabilities: [
      "Test drive scheduling",
      "Appointment management",
      "Dealer coordination",
      "Token-based booking",
    ],
    businessValue: [
      "Improved customer engagement",
      "Better dealership coordination",
      "Streamlined booking experience",
    ],
  },
  {
    number: "5",
    title: "RC Transfer",
    shortDesc: "Hassle-free ownership transfer with full transparency.",
    detailedOverview:
      "Carosa simplifies vehicle ownership transfer through a transparent and digitally managed RC transfer workflow that reduces delays and paperwork.",
    capabilities: [
      "Ownership transfer tracking",
      "Documentation support",
      "Status monitoring",
      "Transparent workflows",
    ],
    businessValue: [
      "Reduced transfer complexity",
      "Increased transparency",
      "Better user trust",
    ],
  },
  {
    number: "6",
    title: "Services",
    shortDesc: "Book inspections, assistance, and additional services.",
    detailedOverview:
      "The Services module extends the platform beyond transactions and supports users throughout the vehicle ownership lifecycle.",
    capabilities: [
      "Vehicle inspections",
      "Ownership assistance",
      "Additional vehicle services",
      "Customer support",
    ],
    businessValue: [
      "Improved customer retention",
      "Enhanced ownership experience",
      "End-to-end service ecosystem",
    ],
  },
];

// Data mapping for Understanding the Problem
const CHALLENGES = [
  {
    title: "Fragmented Car Buying & Selling Experience",
    description:
      "Users had to rely on multiple disconnected platforms for buying, selling, financing, and managing vehicles. This created friction and increased transaction complexity.",
  },
  {
    title: "Lack of Trust in Inspections & RC Transfer",
    description:
      "Customers often questioned the authenticity of inspections and ownership transfer processes, resulting in reduced confidence.",
  },
  {
    title: "No Unified Platform for Buy, Sell & Finance",
    description:
      "Most solutions only addressed one part of the vehicle lifecycle, forcing users to switch between different providers.",
  },
  {
    title: "Complex and Outdated User Experience",
    description:
      "Traditional vehicle transactions involved manual paperwork, multiple touchpoints, and inefficient processes that negatively impacted user satisfaction.",
  },
];

// Data mapping for Our Approach
const SOLUTIONS = [
  {
    title: "Unified Platform for Buying, Selling & Financing Cars",
    description:
      "All vehicle-related activities are managed through a centralized platform that provides convenience and consistency.",
  },
  {
    title: "Verified Inspections & Secure Ownership Transfer",
    description:
      "Trust is established through verified inspection processes and secure ownership transfer workflows.",
  },
  {
    title: "Seamless User Experience Across Web & Mobile",
    description:
      "Users enjoy a consistent experience regardless of device or platform.",
  },
  {
    title: "Dealer-Enabled Ecosystem with Admin Control",
    description:
      "Dealers, administrators, and users operate within a controlled environment that improves operational efficiency and governance.",
  },
];

// Data mapping for Our Vision
const VISIONS = [
  {
    title: "Deliver a Seamless User-First Experience",
    description: "Every feature is designed around customer convenience and usability.",
  },
  {
    title: "Build Trust Through Verified Processes",
    description: "Verification and transparency are embedded into critical workflows.",
  },
  {
    title: "Simplify Complex Car Transactions",
    description: "Traditional complexities are replaced with streamlined digital processes.",
  },
  {
    title: "Enable a Fully Digital Ownership Journey",
    description: "Users can manage their vehicle lifecycle through a single platform.",
  },
];

// Data mapping for Business Control
const BUSINESS_CONTROL_BLOCKS = [
  {
    title: "Car Listings & Inventory Management",
    items: ["Manage vehicle inventory", "Track listings", "Monitor stock availability"],
  },
  {
    title: "User & KYC Verification System",
    items: ["User onboarding", "Identity verification", "Compliance management"],
  },
  {
    title: "Offer & Negotiation Tracking",
    items: ["Offer management", "Negotiation monitoring", "Transaction visibility"],
  },
  {
    title: "Loan & Finance Management",
    items: ["Loan processing", "Financing workflows", "Approval management"],
  },
  {
    title: "Content & Banner Control",
    items: ["Marketing content management", "Promotional campaign control", "Homepage banner management"],
  },
  {
    title: "Role-Based Access & Permissions",
    items: ["Administrator roles", "Dealer roles", "Staff permissions", "Secure access control"],
  },
];

// Data mapping for Our Contribution
const CONTRIBUTIONS = [
  {
    title: "Designed and Developed a Complete Car Commerce Ecosystem",
    description:
      "Created an integrated platform covering vehicle buying, selling, financing, ownership transfer, and services.",
  },
  {
    title: "Built Scalable Mobile & Web Platform Architecture",
    description:
      "Developed a scalable architecture capable of supporting future growth and expansion.",
  },
  {
    title: "Implemented Secure Inspection & RC Transfer Workflows",
    description:
      "Established trusted workflows for inspections and ownership transfers.",
  },
  {
    title: "Integrated Finance Modules and User Journey Optimization",
    description:
      "Improved accessibility to financing while optimizing conversion pathways.",
  },
  {
    title: "Delivered Seamless UI/UX Focused on Conversion and Trust",
    description:
      "Created intuitive user experiences designed to improve engagement and confidence.",
  },
];

// Data mapping for Performance Insights
const METRICS = [
  {
    title: "Faster Process",
    description: "Streamlined end-to-end car transaction process.",
  },
  {
    title: "Improved User Trust",
    description: "Built confidence through verified inspections and workflows.",
  },
  {
    title: "Higher Engagement",
    description: "Increased user engagement across buy and sell journeys.",
  },
  {
    title: "Seamless Experience",
    description: "Consistent and smooth experience across all devices.",
  },
  {
    title: "Scalable Growth",
    description: "Robust architecture designed to scale with future needs.",
  },
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-mesh-gradient">
      {/* Top scroll progress indicator */}
      <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[3.5px] bg-[#8EC73E] origin-left z-9999 pointer-events-none" />

      {/* Top Header Navbar */}
      <header className="sticky top-0 z-50 w-full bg-white/20 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <motion.a 
              href="#hero" 
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center hover:opacity-90 transition-opacity"
            >
              <img
                src="/logo.png"
                alt="Carosa Logo"
                className="h-10 w-auto object-contain"
              />
            </motion.a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div id="hero">
        <HeroSection />
      </div>

      {/* Main Content Layout with Sidebar navigation */}
      <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-0 pb-0 lg:pt-0 lg:pb-0">
        {/* Page Sections Column */}
        <div>
            {/* PLATFORM OVERVIEW */}
            <section id="platform-overview" className="scroll-mt-20 w-full py-10 lg:py-12">
              <SectionHeader
                label="PLATFORM OVERVIEW"
                heading="Core Features & Capabilities"
                highlight="A complete ecosystem designed to simplify every stage of car ownership."
              />

              <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                {FEATURES.map((feat, idx) => (
                  <FeatureCard
                    key={idx}
                    index={idx}
                    number={feat.number}
                    title={feat.title}
                    shortDesc={feat.shortDesc}
                    detailedOverview={feat.detailedOverview}
                    capabilities={feat.capabilities}
                    businessValue={feat.businessValue}
                  />
                ))}
              </div>
            </section>

            {/* UNDERSTANDING THE PROBLEM */}
            <section id="understanding-the-problem" className="scroll-mt-20 w-full py-10 lg:py-12">
              <SectionHeader
                label="UNDERSTANDING THE PROBLEM"
                heading="The Challenge"
                highlight="Before Carosa, customers faced several challenges during vehicle transactions."
              />

              <div className="grid gap-4 lg:grid-cols-2 items-center">
                {/* Left Side: Challenge Cards */}
                <div className="space-y-2.5">
                  {CHALLENGES.map((ch, idx) => (
                    <InfoCard
                      key={idx}
                      index={idx}
                      title={ch.title}
                      description={ch.description}
                      type="challenge"
                    />
                  ))}
                </div>

                {/* Right Side: Visual Mockup */}
                <div>
                  <ChallengeMockup />
                </div>
              </div>
            </section>

            {/* OUR APPROACH */}
            <section id="our-approach" className="scroll-mt-20 w-full py-10 lg:py-12">
              <SectionHeader
                label="OUR APPROACH"
                heading="The Solution"
                highlight="We built Carosa as a complete digital ecosystem that simplifies car buying, selling, financing, and ownership into one seamless and trusted platform."
              />

              <div className="grid gap-3.5 sm:grid-cols-2">
                {SOLUTIONS.map((sol, idx) => (
                  <InfoCard
                    key={idx}
                    index={idx}
                    title={sol.title}
                    description={sol.description}
                    type="solution"
                  />
                ))}
              </div>
            </section>

            {/* OUR VISION */}
            <section id="our-vision" className="scroll-mt-20 w-full py-10 lg:py-12 overflow-visible">
              <div className="grid gap-6 lg:grid-cols-12 items-center">
                {/* Left Side: Mobile Screens Mockup Collage */}
                <div className="order-2 lg:order-1 lg:col-span-7 overflow-visible">
                  <VisionMockup />
                </div>

                {/* Right Side: Vision Details */}
                <div className="order-1 lg:order-2 lg:col-span-5 space-y-3 relative">
                  {/* Label with Line */}
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-bold tracking-wider text-brand-green uppercase">Our Vision</span>
                    <div className="h-[1.5px] flex-1 bg-gradient-to-r from-brand-blue/30 via-slate-200 to-transparent dark:from-brand-green/30 dark:via-zinc-800" />
                  </div>

                  {/* Heading */}
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-brand-blue dark:text-white leading-tight">
                    Redefining Car <span className="text-brand-green">Ownership Experience</span>
                  </h2>

                  {/* Highlight/Description */}
                  <p className="text-xs sm:text-sm text-slate-650 dark:text-zinc-400 leading-relaxed font-medium">
                    To create a seamless, transparent, and trusted digital ecosystem that simplifies how people buy, sell, finance, and manage their vehicles.
                  </p>

                  {/* Vision List Items (Un-boxed, Premium Inline Layout) */}
                  <div className="space-y-2.5">
                    {VISIONS.map((vis, idx) => (
                      <div key={idx} className="flex gap-3 items-start group">
                        <div className="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-sm transition-transform duration-300 group-hover:scale-110 dark:bg-brand-green dark:text-zinc-950">
                          <svg
                            className="h-3.5 w-3.5 transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="3"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-brand-blue dark:group-hover:text-brand-green transition-colors duration-300">
                            {vis.title}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                            {vis.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Sports Car Chevron Speed Accent */}
                  <div className="flex flex-col gap-1 items-end justify-end mt-4 pr-2 pointer-events-none opacity-80 select-none">
                    <div className="flex gap-1.5">
                      <div className="w-5 h-3 bg-brand-blue/25 dark:bg-brand-green/20 transform -skew-x-[25deg] rounded-[1px]" />
                      <div className="w-5 h-3 bg-brand-blue dark:bg-brand-green transform -skew-x-[25deg] rounded-[1px]" />
                    </div>
                    <div className="flex gap-1.5 mr-2">
                      <div className="w-5 h-3 bg-brand-blue/25 dark:bg-brand-green/20 transform -skew-x-[25deg] rounded-[1px]" />
                      <div className="w-5 h-3 bg-brand-blue dark:bg-brand-green transform -skew-x-[25deg] rounded-[1px]" />
                    </div>
                    <div className="flex gap-1.5 mr-4">
                      <div className="w-5 h-3 bg-brand-blue/25 dark:bg-brand-green/20 transform -skew-x-[25deg] rounded-[1px]" />
                      <div className="w-5 h-3 bg-brand-blue dark:bg-brand-green transform -skew-x-[25deg] rounded-[1px]" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* BUSINESS CONTROL */}
            <section id="business-control" className="scroll-mt-20 w-full py-10 lg:py-12">
              <div className="grid gap-6 lg:grid-cols-12 items-center">
                
                {/* Left Column: Realistic Scrolling Tilted Laptop Mockup */}
                <div className="lg:col-span-7 w-full overflow-visible">
                  <DashboardLaptopMockup />
                </div>

                {/* Right Column: Custom Title, Description, and Bullet Point Cards */}
                <div className="lg:col-span-5 space-y-3">
                  {/* Brand Header & Accent Underline */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <img
                        src="/logo.png"
                        alt="Carosa Logo"
                        className="h-8 w-auto object-contain"
                      />
                      <span className="text-xs font-black tracking-wider text-[#8EC73E] uppercase">
                        Business Control
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#243E9B] dark:text-white leading-tight select-none">
                        Admin & Platform Management
                      </h2>
                      {/* Underline accent line */}
                      <div className="h-[2px] w-16 bg-[#243E9B] rounded-full" />
                    </div>

                    <p className="text-xs text-slate-500 font-medium max-w-2xl leading-relaxed">
                      A powerful backend system enabling complete control over users, listings, and operations.
                    </p>
                  </div>

                  {/* Bullet Point Cards (Nested List) */}
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {BUSINESS_CONTROL_BLOCKS.map((block, idx) => (
                      <div
                        key={idx}
                        className="group rounded-xl border border-slate-200 bg-white p-2.5 shadow-xs hover:border-brand-blue/30 hover:shadow-md transition-all duration-300 dark:border-zinc-800 dark:bg-zinc-900/50"
                      >
                        {/* Header with blue circle and white right arrow */}
                        <div className="mb-2 flex items-center gap-2">
                          <div className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-xs">
                            <svg
                              className="h-3 w-3"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="2.5"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </div>
                          <h4 className="text-[11px] font-bold text-slate-800 dark:text-white transition-colors duration-300">
                            {block.title}
                          </h4>
                        </div>

                        {/* Sub-items list */}
                        <ul className="space-y-1 pt-1.5 border-t border-slate-100 dark:border-zinc-800">
                          {block.items.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-2 text-[10.5px] text-black dark:text-white font-medium"
                            >
                              <span className="h-1 w-1 rounded-full bg-brand-green" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </section>

            {/* OUR CONTRIBUTION */}
            <section id="our-contribution" className="scroll-mt-20 w-full py-10 lg:py-12">
              <div className="grid gap-6 lg:grid-cols-12 items-center">
                
                {/* Left Column: DeliveredMockup collage */}
                <div className="lg:col-span-6 w-full order-2 lg:order-1 overflow-visible">
                  <DeliveredMockup />
                </div>

                {/* Right Column: Title and Timeline */}
                <div className="lg:col-span-6 space-y-3 order-1 lg:order-2">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <img
                        src="/logo.png"
                        alt="Carosa Logo"
                        className="h-8 w-auto object-contain"
                      />
                      <span className="text-xs font-black tracking-wider text-[#8EC73E] uppercase">
                        Our Contribution
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#243E9B] leading-tight select-none dark:text-white">
                        What We Delivered
                      </h2>
                      <div className="h-[2px] w-16 bg-[#243E9B] rounded-full dark:bg-brand-green" />
                    </div>
                  </div>

                  <ContentBlock type="contribution" contributions={CONTRIBUTIONS} />
                </div>

              </div>
            </section>

            {/* PERFORMANCE INSIGHTS */}
            <section id="performance-insights" className="scroll-mt-20 w-full py-10 lg:py-12">
              <div className="grid gap-6 lg:grid-cols-12 items-center mb-3.5">
                
                {/* Left Column: Heading */}
                <div className="lg:col-span-7 space-y-1">
                  <h3 className="text-base sm:text-lg font-bold tracking-wide text-[#8EC73E] select-none">
                    Performance Insights
                  </h3>

                  <div className="space-y-1.5">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#243E9B] leading-tight select-none dark:text-white">
                      Success Metrics
                    </h2>
                    {/* Underline accent line matching reference image */}
                    <div className="h-[2px] w-full max-w-[250px] bg-[#243E9B] dark:bg-brand-green" />
                  </div>
                </div>

                {/* Right Column: Performance Chart */}
                <div className="lg:col-span-5 w-full overflow-visible">
                  <PerformanceChart />
                </div>

              </div>

              {/* Sports Car Chevron Speed Accent - Centered above the cards */}
              <div className="flex justify-center gap-1.5 opacity-80 select-none mb-3">
                <div className="w-5 h-3 bg-[#243E9B]/25 dark:bg-brand-green/20 transform -skew-x-[25deg] rounded-[1px]" />
                <div className="w-5 h-3 bg-[#243E9B] dark:bg-brand-green transform -skew-x-[25deg] rounded-[1px]" />
                <div className="w-5 h-3 bg-[#243E9B] dark:bg-brand-green transform -skew-x-[25deg] rounded-[1px]" />
              </div>

              {/* Staggered Metrics Cards Grid (Centered flex list) */}
              <div className="flex flex-wrap justify-center gap-4 max-w-6xl mx-auto">
                {METRICS.map((met, idx) => (
                  <MetricCard
                    key={idx}
                    index={idx}
                    title={met.title}
                    description={met.description}
                  />
                ))}
              </div>
            </section>

            {/* GET IN TOUCH */}
            <div id="get-in-touch-anchor" className="scroll-mt-20 w-full py-10 lg:py-12">
              <CTASection />
            </div>
          </div>
      </main>
    </div>
  );
}
