"use client";

import React, { useState } from "react";

interface MetricDataPoint {
  label: string;
  value: number;
  secondaryVal?: string;
  cx: number;
  cy: number;
}

export default function PerformanceInsightsChart() {
  const [activeMetric, setActiveMetric] = useState<"volume" | "trust" | "growth">("volume");
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  // Data 1: Transaction Volume Growth (Monthly - units sold)
  const volumeData: MetricDataPoint[] = [
    { label: "Jan", value: 120, cx: 30, cy: 160 },
    { label: "Feb", value: 180, cx: 100, cy: 130 },
    { label: "Mar", value: 240, cx: 170, cy: 100 },
    { label: "Apr", value: 310, cx: 240, cy: 75 },
    { label: "May", value: 430, cx: 310, cy: 45 },
    { label: "Jun", value: 520, cx: 380, cy: 20 },
  ];

  // Data 2: User Trust Rating (%)
  const trustData: MetricDataPoint[] = [
    { label: "Month 1", value: 68, cx: 30, cy: 140 },
    { label: "Month 2", value: 72, cx: 100, cy: 130 },
    { label: "Month 3", value: 84, cx: 170, cy: 95 },
    { label: "Month 4", value: 91, cx: 240, cy: 65 },
    { label: "Month 5", value: 95, cx: 310, cy: 50 },
    { label: "Month 6", value: 98, cx: 380, cy: 25 },
  ];

  // Data 3: Ecosystem Growth (Dealers & listings count)
  const growthData: MetricDataPoint[] = [
    { label: "Q1 '25", value: 120, secondaryVal: "1,200 listings", cx: 30, cy: 150 },
    { label: "Q2 '25", value: 145, secondaryVal: "1,800 listings", cx: 100, cy: 130 },
    { label: "Q3 '25", value: 172, secondaryVal: "2,400 listings", cx: 170, cy: 110 },
    { label: "Q4 '25", value: 198, secondaryVal: "3,100 listings", cx: 240, cy: 90 },
    { label: "Q1 '26", value: 216, secondaryVal: "4,200 listings", cx: 310, cy: 70 },
    { label: "Q2 '26", value: 248, secondaryVal: "5,320 listings", cx: 380, cy: 40 },
  ];

  const getActiveData = () => {
    switch (activeMetric) {
      case "volume":
        return volumeData;
      case "trust":
        return trustData;
      case "growth":
        return growthData;
    }
  };

  const getMetricTitle = () => {
    switch (activeMetric) {
      case "volume":
        return "Carosa Monthly Transactions Volume";
      case "trust":
        return "User Trust & Process Rating Growth (%)";
      case "growth":
        return "Ecosystem Dealerships & Inventory Growth";
    }
  };

  const currentPoints = getActiveData();

  return (
    <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800/80 p-5 rounded-2xl shadow-sm space-y-6">
      
      {/* Metric selection tabs bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100 dark:border-zinc-850">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            {getMetricTitle()}
          </h3>
          <p className="text-xs text-slate-400 dark:text-zinc-550 mt-1 font-medium">
            Click metric tabs below to switch success indicators
          </p>
        </div>

        {/* Tab Controllers */}
        <div className="flex gap-2 bg-slate-50 dark:bg-zinc-950 p-1 rounded-lg border border-slate-150 dark:border-zinc-850/80">
          {[
            { id: "volume", label: "Transaction Volume" },
            { id: "trust", label: "Trust Score %" },
            { id: "growth", label: "Ecosystem Growth" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveMetric(tab.id as "volume" | "trust" | "growth");
                setHoveredPoint(null);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                activeMetric === tab.id
                  ? "bg-brand-blue text-white shadow-xs dark:bg-brand-green dark:text-zinc-950"
                  : "text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas Area */}
      <div className="relative w-full overflow-x-auto no-scrollbar">
        <div className="min-w-[420px] h-56 relative px-4 pt-4">
          
          <svg className="w-full h-full" viewBox="0 0 420 200" fill="none">
            {/* Grid background lines */}
            {[0, 50, 100, 150, 200].map((y, i) => (
              <line key={i} x1="0" y1={y} x2="420" y2={y} stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-zinc-800/50" />
            ))}

            {/* Render Area/Line according to current metric */}
            {activeMetric === "volume" && (
              <>
                <path
                  d="M 30,160 L 100,130 L 170,100 L 240,75 L 310,45 L 380,20 L 380,200 L 30,200 Z"
                  fill="url(#gradient-vol)"
                  opacity="0.12"
                />
                <path
                  d="M 30,160 L 100,130 L 170,100 L 240,75 L 310,45 L 380,20"
                  stroke="#2A3A92"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="dark:stroke-brand-green"
                />
              </>
            )}

            {activeMetric === "trust" && (
              <>
                <path
                  d="M 30,140 C 60,135 80,132 100,130 C 130,127 150,110 170,95 C 200,75 220,70 240,65 C 270,58 290,54 310,50 C 340,44 360,32 380,25 L 380,200 L 30,200 Z"
                  fill="url(#gradient-trust)"
                  opacity="0.12"
                />
                <path
                  d="M 30,140 C 60,135 80,132 100,130 C 130,127 150,110 170,95 C 200,75 220,70 240,65 C 270,58 290,54 310,50 C 340,44 360,32 380,25"
                  stroke="#8EC73E"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="dark:stroke-[#8EC73E]"
                />
              </>
            )}

            {activeMetric === "growth" && (
              <>
                {/* Visual bar representation for growth */}
                {currentPoints.map((pt, i) => (
                  <rect
                    key={i}
                    x={pt.cx - 15}
                    y={pt.cy}
                    width="30"
                    height={200 - pt.cy}
                    fill={hoveredPoint === i ? "#8EC73E" : "#2A3A92"}
                    rx="4"
                    opacity={hoveredPoint === i ? 1 : 0.8}
                    className="transition-all duration-200 cursor-pointer dark:fill-zinc-800 dark:hover:fill-brand-green"
                    onMouseEnter={() => setHoveredPoint(i)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                ))}
              </>
            )}

            {/* Highlight tooltips & anchor dots for line/area charts */}
            {activeMetric !== "growth" && currentPoints.map((pt, i) => (
              <g key={i}>
                <circle
                  cx={pt.cx}
                  cy={pt.cy}
                  r={hoveredPoint === i ? "6" : "4.5"}
                  fill={hoveredPoint === i ? "#8EC73E" : "#2A3A92"}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  className="cursor-pointer transition-all duration-200 dark:fill-brand-green"
                  onMouseEnter={() => setHoveredPoint(i)}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
              </g>
            ))}

            {/* SVG Definitions */}
            <defs>
              <linearGradient id="gradient-vol" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2A3A92" />
                <stop offset="100%" stopColor="#8EC73E" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="gradient-trust" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8EC73E" />
                <stop offset="100%" stopColor="#2A3A92" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Render Tooltip overlay */}
          {hoveredPoint !== null && (
            <div
              className="absolute bg-slate-900 text-white dark:bg-zinc-950 p-2.5 rounded shadow-lg border border-slate-700 pointer-events-none text-center select-none text-[11px] font-bold z-20"
              style={{
                left: `${currentPoints[hoveredPoint].cx - 50}px`,
                top: `${currentPoints[hoveredPoint].cy - 48}px`,
                width: "100px",
              }}
            >
              <div>{currentPoints[hoveredPoint].label}</div>
              <div className="text-brand-green font-extrabold mt-0.5">
                {activeMetric === "volume" && `${currentPoints[hoveredPoint].value} units`}
                {activeMetric === "trust" && `${currentPoints[hoveredPoint].value}% Score`}
                {activeMetric === "growth" && `${currentPoints[hoveredPoint].value} dealers`}
              </div>
              {currentPoints[hoveredPoint].secondaryVal && (
                <div className="text-[9px] text-slate-400 font-semibold">{currentPoints[hoveredPoint].secondaryVal}</div>
              )}
            </div>
          )}

          {/* Bottom X Labels */}
          <div className="absolute bottom-0 left-4 right-4 flex justify-between px-1 text-[10px] font-bold text-slate-450 dark:text-zinc-500 pointer-events-none">
            {currentPoints.map((pt, i) => (
              <span
                key={i}
                style={{ width: "40px", textAlign: "center" }}
                onMouseEnter={() => setHoveredPoint(i)}
                onMouseLeave={() => setHoveredPoint(null)}
                className={`cursor-pointer transition-colors duration-150 ${hoveredPoint === i ? "text-brand-blue dark:text-brand-green font-extrabold" : ""}`}
              >
                {pt.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      
    </div>
  );
}
