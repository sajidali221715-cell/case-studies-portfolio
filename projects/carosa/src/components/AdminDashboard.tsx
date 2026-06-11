"use client";

import React, { useState } from "react";

// Types & Interfaces
interface TabItem {
  id: string;
  name: string;
  badge?: number;
}

interface Order {
  id: string;
  customer: string;
  model: string;
  amount: string;
  status: "Paid" | "Processing" | "Pending";
}

interface Lead {
  name: string;
  role: string;
  time: string;
  avatar: string;
  initials: string;
  color: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [timePeriod, setTimePeriod] = useState<string>("This Month");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  
  // Hover state for charts tooltip
  const [hoveredWeek, setHoveredWeek] = useState<number | null>(null);
  const [hoveredGmv, setHoveredGmv] = useState<number | null>(null);
  const [hoveredDonut, setHoveredDonut] = useState<string | null>(null);

  // 25 Sidebar tabs from Figma
  const tabs: TabItem[] = [
    { id: "dashboard", name: "Admin Dashboard" },
    { id: "drive-hub", name: "Carosa Drive Hub", badge: 3 },
    { id: "dealer-mgmt", name: "Dealer Management" },
    { id: "inventory-mgmt", name: "Inventory Management" },
    { id: "inspection-pdi", name: "Inspection & PDI", badge: 8 },
    { id: "customer-mgmt", name: "Customer Management" },
    { id: "lead-mgmt", name: "Lead Management" },
    { id: "req-fulfillment", name: "Requirement Fulfillment" },
    { id: "best-offer", name: "Best Offer Management" },
    { id: "test-drive-delivery", name: "Test Drive & Delivery Management" },
    { id: "order-mgmt", name: "Order Management" },
    { id: "loan-finance", name: "Loan & Finance", badge: 5 },
    { id: "auto-insurance", name: "Auto Insurance" },
    { id: "carosa-care", name: "Carosa Care (Services)" },
    { id: "marketing-seo", name: "Marketing & SEO" },
    { id: "deals-offers", name: "Deals & Offers" },
    { id: "billing-payment", name: "Billing and Payment" },
    { id: "news-blog", name: "News & Blog" },
    { id: "company-legal", name: "Company & Legal" },
    { id: "support-feedback", name: "Support & Feedback" },
    { id: "content-mgmt", name: "Content Management" },
    { id: "report-analysis", name: "Report & Analysis" },
    { id: "employee-mgmt", name: "Employee Management" },
    { id: "notifications-comm", name: "Notifications & Communication" },
    { id: "audit-logs", name: "Audit Logs & Security" },
  ];

  // Helper icons selector
  const getTabIcon = (id: string, active: boolean) => {
    const strokeColor = active ? "#8EC73E" : "currentColor";
    const className = "w-4 h-4 shrink-0 transition-colors duration-200";

    switch (id) {
      case "dashboard":
        return (
          <svg className={className} fill="none" viewBox="0 0 24 24" stroke={strokeColor} strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        );
      case "drive-hub":
        return (
          <svg className={className} fill="none" viewBox="0 0 24 24" stroke={strokeColor} strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        );
      case "dealer-mgmt":
        return (
          <svg className={className} fill="none" viewBox="0 0 24 24" stroke={strokeColor} strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        );
      case "inventory-mgmt":
        return (
          <svg className={className} fill="none" viewBox="0 0 24 24" stroke={strokeColor} strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
          </svg>
        );
      case "inspection-pdi":
        return (
          <svg className={className} fill="none" viewBox="0 0 24 24" stroke={strokeColor} strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        );
      case "customer-mgmt":
        return (
          <svg className={className} fill="none" viewBox="0 0 24 24" stroke={strokeColor} strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        );
      case "lead-mgmt":
        return (
          <svg className={className} fill="none" viewBox="0 0 24 24" stroke={strokeColor} strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        );
      case "loan-finance":
        return (
          <svg className={className} fill="none" viewBox="0 0 24 24" stroke={strokeColor} strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return (
          <svg className={className} fill="none" viewBox="0 0 24 24" stroke={strokeColor} strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 00-2 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        );
    }
  };

  // Recent Orders Data matching Figma
  const orders: Order[] = [
    { id: "CRS-10482", customer: "Rohit Sharma", model: "Hyundai Creta 2022", amount: "₹ 10,20,000", status: "Paid" },
    { id: "CRS-10483", customer: "Sneha Verma", model: "Maruti Baleno 2021", amount: "₹ 10,20,000", status: "Paid" },
    { id: "CRS-10484", customer: "Sneha Verma", model: "Maruti Baleno 2021", amount: "₹ 10,20,000", status: "Processing" },
    { id: "CRS-10485", customer: "Sneha Verma", model: "Maruti Baleno 2021", amount: "₹ 10,20,000", status: "Pending" },
    { id: "CRS-10486", customer: "Sneha Verma", model: "Maruti Baleno 2021", amount: "₹ 10,20,000", status: "Processing" },
  ];

  // Recent Leads Data matching Figma
  const leads: Lead[] = [
    { name: "Natal Creig", role: "Interested in Creta", time: "10 mins ago", avatar: "NC", initials: "NC", color: "bg-blue-500" },
    { name: "Drew Cana", role: "Test Drive Request", time: "1 hour ago", avatar: "DC", initials: "DC", color: "bg-emerald-500" },
    { name: "Andi Lane", role: "Loan Approved (HDFC)", time: "3 hours ago", avatar: "AL", initials: "AL", color: "bg-indigo-500" },
    { name: "Kate Morrison", role: "Valuation Request", time: "6 hours ago", avatar: "KM", initials: "KM", color: "bg-amber-500" },
    { name: "Melody Macy", role: "Negotiation (Baleno)", time: "12 hours ago", avatar: "MM", initials: "MM", color: "bg-rose-500" },
  ];

  // Stats Data
  const stats = [
    { label: "Total Active Dealer", value: "216", change: "+12", icon: "🤝", color: "border-l-4 border-blue-500" },
    { label: "Total Listing", value: "1,284", change: "+84", icon: "🚗", color: "border-l-4 border-emerald-500" },
    { label: "Total Listed GMV", value: "₹ 142.7L", change: "+₹ 18.2L", icon: "💰", color: "border-l-4 border-amber-500" },
    { label: "Total Inspected Listing", value: "5,320", change: "+246", icon: "🛡️", color: "border-l-4 border-indigo-500" },
    { label: "Avg. Listing Per Dealer", value: "5.9", change: "+0.4", icon: "📈", color: "border-l-4 border-purple-500" },
    { label: "Total Load", value: "24,860", change: "+1,205", icon: "⚖️", color: "border-l-4 border-slate-500" },
    { label: "Total Best Offer", value: "3,412", change: "+312", icon: "🏷️", color: "border-l-4 border-teal-500" },
    { label: "Total Booking", value: "1,086", change: "+45", icon: "🎟️", color: "border-l-4 border-cyan-500" },
    { label: "Total Test Drive", value: "2,154", change: "+180", icon: "🔑", color: "border-l-4 border-orange-500" },
    { label: "Total Cancel Test Drive", value: "186", change: "-8", icon: "❌", color: "border-l-4 border-rose-500" },
    { label: "Total Car Order", value: "932", change: "+42", icon: "🛒", color: "border-l-4 border-sky-500" },
    { label: "Total Revenue", value: "₹ 18.6L", change: "+₹ 2.4L", icon: "💎", color: "border-l-4 border-lime-500" },
  ];

  // Donut chart segments for Inventory Mix (Hatchback 10%, Sedan 27%, SUV 36%, Luxury 17%) -> Sums to 90
  const donutSegments = [
    { label: "Hatchback", value: 10, percent: "11%", color: "#2A3A92", offset: 0, strokeDash: "62.8 565.2" },
    { label: "Sedan", value: 27, percent: "30%", color: "#8EC73E", offset: -62.8, strokeDash: "169.6 565.2" },
    { label: "SUV", value: 36, percent: "40%", color: "#00a8cc", offset: -232.4, strokeDash: "226.1 565.2" },
    { label: "Luxury", value: 17, percent: "19%", color: "#f7b500", offset: -458.5, strokeDash: "106.7 565.2" },
  ];

  // Bar Chart Data (Jul: 26, Aug: 40, Sep: 20, Oct: 6) in L
  const barChartGmv = [
    { month: "Jul", value: 26, height: "65%" },
    { month: "Aug", value: 40, height: "100%" },
    { month: "Sep", value: 20, height: "50%" },
    { month: "Oct", value: 6, height: "15%" },
  ];

  // Weekly Revenue spline points (Wk27 to Wk38)
  const revenuePoints = [
    { wk: "Wk27", rev: 32, cx: 30, cy: 152 },
    { wk: "Wk28", rev: 45, cx: 90, cy: 126 },
    { wk: "Wk29", rev: 28, cx: 150, cy: 160 },
    { wk: "Wk30", rev: 8, cx: 210, cy: 200 },
    { wk: "Wk31", rev: 30, cx: 270, cy: 156 },
    { wk: "Wk32", rev: 68, cx: 330, cy: 80 },
    { wk: "Wk33", rev: 82, cx: 390, cy: 52 },
    { wk: "Wk34", rev: 48, cx: 450, cy: 120 },
    { wk: "Wk35", rev: 22, cx: 510, cy: 172 },
    { wk: "Wk36", rev: 66, cx: 570, cy: 84 },
    { wk: "Wk37", rev: 38, cx: 630, cy: 140 },
    { wk: "Wk38", rev: 44, cx: 690, cy: 128 },
  ];

  const dashboardContent = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Column: Core Dashboard Panels (9/12) */}
      <div className="lg:col-span-9 space-y-6">
        
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-xs border border-slate-100 dark:border-zinc-800/80 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 ${stat.color}`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold text-slate-400 dark:text-zinc-500 leading-tight">
                  {stat.label}
                </span>
                <span className="text-lg leading-none select-none">{stat.icon}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white leading-tight">
                  {stat.value}
                </span>
                <span className={`text-[10px] font-bold mt-1 ${stat.change.startsWith("-") ? "text-rose-500" : "text-emerald-500"}`}>
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row 1: Donut & Sold GMV Bar Chart */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Inventory Mix (Donut) */}
          <div className="md:col-span-5 bg-white dark:bg-zinc-900 p-5 rounded-xl border border-slate-100 dark:border-zinc-805/80 shadow-xs flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Inventory Mix
              </h3>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center py-2">
              <div className="relative w-40 h-40">
                <svg className="w-full h-full transform -rotate-95" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="90" fill="transparent" stroke="#f1f5f9" strokeWidth="20" className="dark:stroke-zinc-800" />
                  {donutSegments.map((seg, idx) => (
                    <circle
                      key={idx}
                      cx="100"
                      cy="100"
                      r="90"
                      fill="transparent"
                      stroke={seg.color}
                      strokeWidth="20"
                      strokeDasharray={seg.strokeDash}
                      strokeDashoffset={seg.offset}
                      strokeLinecap="butt"
                      className="transition-all duration-300 cursor-pointer"
                      style={{
                        transformOrigin: "50% 50%",
                        opacity: hoveredDonut === seg.label ? 1 : hoveredDonut ? 0.6 : 1,
                      }}
                      onMouseEnter={() => setHoveredDonut(seg.label)}
                      onMouseLeave={() => setHoveredDonut(null)}
                    />
                  ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-extrabold text-slate-800 dark:text-white leading-none">90</span>
                  <span className="text-[10px] font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-widest mt-1">
                    {hoveredDonut || "Total Mix"}
                  </span>
                </div>
              </div>

              {/* Legends */}
              <div className="flex flex-col gap-2 shrink-0">
                {donutSegments.map((seg, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2.5 px-2 py-1.5 rounded-lg border transition-all duration-200 ${
                      hoveredDonut === seg.label
                        ? "bg-slate-50 dark:bg-zinc-800/50 border-slate-200 dark:border-zinc-700"
                        : "border-transparent"
                    }`}
                    onMouseEnter={() => setHoveredDonut(seg.label)}
                    onMouseLeave={() => setHoveredDonut(null)}
                  >
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-700 dark:text-zinc-300">{seg.label}</span>
                      <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-semibold">{seg.value} units ({seg.percent})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sold GMV Bar Chart */}
          <div className="md:col-span-7 bg-white dark:bg-zinc-900 p-5 rounded-xl border border-slate-100 dark:border-zinc-800/80 shadow-xs flex flex-col justify-between">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Sold GMV
              </h3>
              <span className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">
                Demo data (₹ Lakhs)
              </span>
            </div>

            <div className="relative h-44 flex items-end justify-between px-6 border-b border-slate-100 dark:border-zinc-800 pt-6">
              {/* Grid Lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-6">
                <div className="border-t border-slate-100/60 dark:border-zinc-800/40 w-full h-0" />
                <div className="border-t border-slate-100/60 dark:border-zinc-800/40 w-full h-0" />
                <div className="border-t border-slate-100/60 dark:border-zinc-800/40 w-full h-0" />
                <div className="border-t border-slate-100/60 dark:border-zinc-800/40 w-full h-0" />
              </div>

              {/* Bars */}
              {barChartGmv.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center w-1/5 relative group cursor-pointer z-10"
                  onMouseEnter={() => setHoveredGmv(idx)}
                  onMouseLeave={() => setHoveredGmv(null)}
                >
                  {/* Tooltip */}
                  {hoveredGmv === idx && (
                    <div className="absolute -top-10 bg-slate-900 text-white text-[10px] font-bold py-1.5 px-2.5 rounded shadow-lg z-20 whitespace-nowrap animate-fade-in dark:bg-zinc-950">
                      ₹ {item.value} Lakhs
                    </div>
                  )}
                  {/* Colored Bar */}
                  <div
                    style={{ height: item.height }}
                    className="w-full bg-[#3b5998] rounded-t-md hover:bg-brand-blue dark:hover:bg-brand-green transition-colors duration-200 shadow-sm"
                  />
                  {/* Label */}
                  <span className="text-[11px] font-bold text-slate-500 dark:text-zinc-400 mt-2 select-none">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart Row 2: Revenue by Week Spline Chart */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl border border-slate-100 dark:border-zinc-800/80 shadow-xs">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Revenue by Week
              </h3>
              <p className="text-[10px] text-slate-450 dark:text-zinc-500 font-semibold mt-1">
                Spline wave representation
              </p>
            </div>
            <span className="text-[10px] font-bold text-slate-450 dark:text-zinc-500">
              Demo data (₹ Lakhs)
            </span>
          </div>

          <div className="relative w-full overflow-x-auto no-scrollbar">
            <div className="min-w-[740px] h-60 relative px-4">
              {/* Spline Path Chart via SVG */}
              <svg className="w-full h-full" viewBox="0 0 740 240" fill="none">
                {/* Horizontal grid lines */}
                {[0, 60, 120, 180, 240].map((y, i) => (
                  <line key={i} x1="0" y1={y} x2="740" y2={y} stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-zinc-800/60" />
                ))}

                {/* Spline gradient fill */}
                <path
                  d="M 30,152 C 60,135 70,130 90,126 C 120,120 135,145 150,160 C 180,190 195,198 210,200 C 240,205 255,170 270,156 C 300,128 315,96 330,80 C 360,48 375,55 390,52 C 420,46 435,90 450,120 C 480,180 495,160 510,172 C 540,196 555,100 570,84 C 600,52 615,120 630,140 C 660,180 675,135 690,128 L 690,240 L 30,240 Z"
                  fill="url(#rev-gradient)"
                  opacity="0.15"
                />

                {/* Spline stroke curve line */}
                <path
                  d="M 30,152 C 60,135 70,130 90,126 C 120,120 135,145 150,160 C 180,190 195,198 210,200 C 240,205 255,170 270,156 C 300,128 315,96 330,80 C 360,48 375,55 390,52 C 420,46 435,90 450,120 C 480,180 495,160 510,172 C 540,196 555,100 570,84 C 600,52 615,120 630,140 C 660,180 675,135 690,128"
                  stroke="#2A3A92"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="dark:stroke-brand-green"
                />

                {/* Hover dots & anchors */}
                {revenuePoints.map((pt, i) => (
                  <g key={i}>
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r={hoveredWeek === i ? "6" : "4"}
                      fill={hoveredWeek === i ? "#8EC73E" : "#2A3A92"}
                      stroke="#ffffff"
                      strokeWidth="2"
                      className="cursor-pointer transition-all duration-200 dark:fill-brand-green"
                      onMouseEnter={() => setHoveredWeek(i)}
                      onMouseLeave={() => setHoveredWeek(null)}
                    />
                    {hoveredWeek === i && (
                      <foreignObject x={pt.cx - 50} y={pt.cy - 52} width="100" height="42">
                        <div className="bg-slate-900 text-white text-[10px] font-bold p-1 rounded shadow-md border border-slate-700 text-center select-none dark:bg-zinc-950">
                          <div>{pt.wk}</div>
                          <div className="text-[#8EC73E] font-extrabold mt-0.5">₹ {pt.rev} Lakhs</div>
                        </div>
                      </foreignObject>
                    )}
                  </g>
                ))}

                {/* SVG Gradient Definition */}
                <defs>
                  <linearGradient id="rev-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2A3A92" />
                    <stop offset="100%" stopColor="#8EC73E" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Bottom X labels */}
              <div className="absolute bottom-0 left-4 right-4 flex justify-between px-2 text-[10px] font-bold text-slate-400 dark:text-zinc-500 pointer-events-none">
                {revenuePoints.map((pt, i) => (
                  <span key={i} style={{ width: "30px", textAlign: "center" }}>{pt.wk}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row 3: Active Listings, Inspected Listings, Hub Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Active Listings Line chart */}
          <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-slate-100 dark:border-zinc-800/80 shadow-xs flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-350">
                Active Listings
              </h4>
              <span className="text-[9px] font-bold text-slate-400 dark:text-zinc-500">
                Count
              </span>
            </div>
            
            <div className="h-32 w-full relative">
              <svg className="w-full h-full" viewBox="0 0 200 120">
                <path d="M 10,95 L 40,80 L 70,100 L 100,110 L 130,95 L 160,40 L 190,25" fill="none" stroke="#8EC73E" strokeWidth="2.5" strokeLinecap="round" />
                {[10, 40, 70, 100, 130, 160, 190].map((x, idx) => (
                  <circle key={idx} cx={x} cy={[95, 80, 100, 110, 95, 40, 25][idx]} r="3" fill="#ffffff" stroke="#8EC73E" strokeWidth="1.5" />
                ))}
              </svg>
              <div className="flex justify-between text-[8px] font-extrabold text-slate-400 dark:text-zinc-500 mt-2 px-1">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>
          </div>

          {/* Inspected Listings Bar chart */}
          <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-slate-100 dark:border-zinc-800/80 shadow-xs flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-350">
                Inspected Listings
              </h4>
              <span className="text-[9px] font-bold text-slate-400 dark:text-zinc-500">
                Count
              </span>
            </div>

            <div className="h-32 w-full relative flex items-end justify-between px-1">
              {[25, 45, 20, 8, 28, 65, 78].map((val, idx) => (
                <div key={idx} className="flex flex-col items-center w-[12%] h-full justify-end">
                  <div style={{ height: `${val}%` }} className="w-full bg-[#8EC73E] rounded-t-[3px] opacity-85" />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[8px] font-extrabold text-slate-400 dark:text-zinc-500 mt-2 px-1">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>

          {/* Orders per Drive Hub comparison */}
          <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-slate-100 dark:border-zinc-800/80 shadow-xs flex flex-col justify-between">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-350">
                Orders per Drive Hub
              </h4>
              <span className="text-[9px] font-bold text-slate-400 dark:text-zinc-500">
                Last 30d
              </span>
            </div>

            <div className="space-y-3 py-1.5">
              {[
                { label: "Drive Hub VNS", val: 62, count: 25 },
                { label: "Drive Hub BBR", val: 100, count: 40 },
                { label: "Drive Hub PAT", val: 45, count: 18 },
              ].map((hub, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-slate-700 dark:text-zinc-300">
                    <span>{hub.label}</span>
                    <span>{hub.count} Orders</span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div style={{ width: `${hub.val}%` }} className="h-full bg-brand-blue dark:bg-brand-green rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl border border-slate-100 dark:border-zinc-800/80 shadow-xs">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Recent Orders
            </h3>
            <span className="text-[10px] text-slate-450 dark:text-zinc-550 font-semibold bg-slate-50 dark:bg-zinc-850 px-2 py-1 rounded">
              Interactive Table Rows
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 dark:border-zinc-800 text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider">
                  <th className="py-3 px-2">Order ID</th>
                  <th className="py-3 px-2">Customer</th>
                  <th className="py-3 px-2">Model</th>
                  <th className="py-3 px-2">Amount</th>
                  <th className="py-3 px-2">Status</th>
                  <th className="py-3 px-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-zinc-850 text-xs font-medium">
                {orders.map((ord, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-slate-50/50 dark:hover:bg-zinc-850/30 transition-colors duration-200 cursor-pointer"
                    onClick={() => setSelectedOrder(ord)}
                  >
                    <td className="py-3 px-2 font-bold text-slate-900 dark:text-slate-100">{ord.id}</td>
                    <td className="py-3 px-2 text-slate-700 dark:text-zinc-300">{ord.customer}</td>
                    <td className="py-3 px-2 text-slate-700 dark:text-zinc-300 italic">{ord.model}</td>
                    <td className="py-3 px-2 font-bold text-slate-800 dark:text-slate-200">{ord.amount}</td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        ord.status === "Paid"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30"
                          : ord.status === "Processing"
                          ? "bg-sky-50 text-sky-700 border-sky-100 dark:bg-sky-950/20 dark:text-sky-400 dark:border-sky-900/30"
                          : "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30"
                      }`}>
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <button
                        className="text-[10px] font-bold text-brand-blue hover:text-brand-blue-light hover:underline dark:text-brand-green dark:hover:text-brand-green-light"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOrder(ord);
                        }}
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Column: Activity Feed & Leads (3/12) */}
      <div className="lg:col-span-3 space-y-6">
        
        {/* Notifications list */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl border border-slate-100 dark:border-zinc-800/80 shadow-xs">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-4 flex items-center justify-between">
            <span>Recent Activity</span>
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-ping" />
          </h3>
          
          <div className="space-y-4 text-xs">
            {[
              { text: "You fixed a bug in the finance ledger reports", time: "59 mins ago", type: "system" },
              { text: "New dealer registered (Noida Autocraft)", time: "1 hour ago", type: "user" },
              { text: "Lead assigned to Rohit: Tata Nexon 2021", time: "12 hours ago", type: "lead" },
              { text: "Andi Lane subscribed to Lucknow Car Club", time: "Today, 11:59 AM", type: "sub" },
              { text: "Backup system database cron run successfully", time: "Yesterday, 3:00 PM", type: "system" },
            ].map((act, i) => (
              <div key={i} className="flex gap-2.5 items-start group">
                <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0 bg-brand-blue dark:bg-brand-green group-hover:scale-125 transition-transform duration-200" />
                <div className="flex-1 space-y-0.5">
                  <p className="text-slate-650 dark:text-zinc-350 leading-relaxed font-medium group-hover:text-slate-900 dark:group-hover:text-white transition-colors duration-200">
                    {act.text}
                  </p>
                  <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-semibold">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Leads Section */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl border border-slate-100 dark:border-zinc-800/80 shadow-xs">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-4">
            Recent Leads
          </h3>

          <div className="space-y-4">
            {leads.map((ld, i) => (
              <div key={i} className="flex items-center gap-3 group">
                {/* Initials Avatar */}
                <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-white text-[10px] font-bold shadow-xs ${ld.color}`}>
                  {ld.initials}
                </div>
                {/* Name / Action */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">
                    {ld.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-550 truncate font-semibold">
                    {ld.role}
                  </p>
                </div>
                {/* Time */}
                <span className="text-[9px] text-slate-400 dark:text-zinc-500 shrink-0 font-bold">
                  {ld.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Customized Sub-Module content templates
  const renderSubModule = (id: string, name: string) => {
    switch (id) {
      case "drive-hub":
        return (
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-slate-100 dark:border-zinc-800 shadow-xs space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-zinc-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{name}</h3>
                <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">Operational status of Carosa physical hub centers</p>
              </div>
              <button className="bg-brand-blue text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-brand-blue-light transition-colors dark:bg-brand-green dark:text-zinc-950 dark:hover:bg-brand-green-light">
                + Add Hub Center
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: " लखनऊ Hub Center", manager: "Rajesh Kumar", activeCars: 34, drivesToday: 12, rating: "4.8", progress: "80%" },
                { name: " वाराणसी Hub Center", manager: "Anoop Dubey", activeCars: 28, drivesToday: 8, rating: "4.6", progress: "65%" },
                { name: " Prayagraj Hub Center", manager: "Vikas Sinha", activeCars: 22, drivesToday: 6, rating: "4.7", progress: "55%" },
              ].map((h, i) => (
                <div key={i} className="p-4 border border-slate-150 rounded-xl dark:border-zinc-800 space-y-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-800 dark:text-white text-sm">{h.name}</h4>
                    <span className="text-xs font-bold text-amber-500 flex items-center gap-0.5">★ {h.rating}</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-600 dark:text-zinc-400">
                    <div className="flex justify-between">
                      <span>Hub Manager:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{h.manager}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Listed Cars:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{h.activeCars} vehicles</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Drives Scheduled:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{h.drivesToday} today</span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400">
                      <span>Hub capacity utilization</span>
                      <span>{h.progress}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div style={{ width: h.progress }} className="h-full bg-brand-blue dark:bg-brand-green" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "dealer-mgmt":
        return (
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-slate-100 dark:border-zinc-800 shadow-xs space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-zinc-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{name}</h3>
                <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">Verify dealership network, settings, and listings limits</p>
              </div>
              <button className="bg-brand-blue text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-brand-blue-light transition-colors dark:bg-brand-green dark:text-zinc-950 dark:hover:bg-brand-green-light">
                + Register New Dealer
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-150 dark:border-zinc-800 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <th className="py-2.5">Dealer Name</th>
                    <th className="py-2.5">Representative</th>
                    <th className="py-2.5">Region</th>
                    <th className="py-2.5">Inventory Count</th>
                    <th className="py-2.5">Verification</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-850 font-medium">
                  {[
                    { name: "AutoWorld Premium Cars", rep: "Anshul Sharma", region: "Lucknow", count: 42, kyc: "Approved" },
                    { name: "Speedways Motorcorp", rep: "Gaurav Verma", region: "Varanasi", count: 18, kyc: "Approved" },
                    { name: "Awadh Elite Dealership", rep: "Rohit Tripathi", region: "Lucknow", count: 24, kyc: "Approved" },
                    { name: "Royal Wheels Hub", rep: "Prashant Misra", region: "Prayagraj", count: 12, kyc: "Pending Review" },
                  ].map((dlr, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-zinc-850/10">
                      <td className="py-3 font-bold text-slate-800 dark:text-white">{dlr.name}</td>
                      <td className="py-3 text-slate-650 dark:text-zinc-350">{dlr.rep}</td>
                      <td className="py-3 text-slate-650 dark:text-zinc-350">{dlr.region}</td>
                      <td className="py-3 font-bold text-slate-800 dark:text-slate-200">{dlr.count} cars listed</td>
                      <td className="py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${
                          dlr.kyc === "Approved" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400" : "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400"
                        }`}>{dlr.kyc}</span>
                      </td>
                      <td className="py-3 text-right">
                        <button className="text-brand-blue dark:text-brand-green font-bold hover:underline mr-3">Configure</button>
                        <button className="text-rose-500 font-bold hover:underline">Suspend</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case "inventory-mgmt":
        return (
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-slate-100 dark:border-zinc-800 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-100 dark:border-zinc-800 pb-4 gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{name}</h3>
                <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">Overview of listed used vehicle stocks</p>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Search listings..."
                  className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                />
                <button className="bg-[#8EC73E] text-slate-950 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-[#a4db52] transition-colors">
                  + Add Stock Car
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { model: "Hyundai Creta 1.6 SX", price: "₹ 11,20,000", year: "2021", km: "34,000 km", fuel: "Diesel", status: "Inspected" },
                { model: "Maruti Baleno Delta 1.2", price: "₹ 6,80,000", year: "2020", km: "28,000 km", fuel: "Petrol", status: "Inspected" },
                { model: "Honda City V i-VTEC", price: "₹ 9,50,000", year: "2019", km: "48,000 km", fuel: "Petrol", status: "Verification Pending" },
                { model: "Mahindra XUV500 W8", price: "₹ 12,40,000", year: "2018", km: "62,000 km", fuel: "Diesel", status: "Inspected" },
              ].map((car, idx) => (
                <div key={idx} className="border border-slate-150 dark:border-zinc-800 rounded-xl overflow-hidden bg-slate-50/50 dark:bg-zinc-850/30 flex flex-col justify-between">
                  <div className="p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                        car.status === "Inspected" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400" : "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400"
                      }`}>{car.status}</span>
                      <span className="text-xs text-slate-400 font-bold">{car.year}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-white text-sm">{car.model}</h4>
                      <p className="text-xs text-slate-450 dark:text-zinc-500 mt-1 font-semibold">{car.km} • {car.fuel}</p>
                    </div>
                  </div>
                  <div className="p-4 border-t border-slate-100 dark:border-zinc-800 flex justify-between items-center bg-white dark:bg-zinc-900">
                    <span className="font-extrabold text-slate-900 dark:text-white text-sm">{car.price}</span>
                    <button className="text-[10px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-zinc-800 dark:text-slate-200 dark:hover:bg-zinc-700 px-2.5 py-1 rounded">Edit</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "loan-finance":
        return (
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-slate-100 dark:border-zinc-800 shadow-xs space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-zinc-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{name}</h3>
                <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">Admin control over vehicle loan requests & approvals</p>
              </div>
              <span className="bg-amber-50 border border-amber-100 text-amber-700 text-[10px] font-extrabold px-3 py-1 rounded-full dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30">
                5 Pending Actions
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-150 dark:border-zinc-800 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <th className="py-2.5">Applicant Name</th>
                    <th className="py-2.5">Model</th>
                    <th className="py-2.5">Requested Loan</th>
                    <th className="py-2.5">Partner Bank</th>
                    <th className="py-2.5">Credit Score (CIBIL)</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-850 font-medium">
                  {[
                    { name: "Vikram Malhotra", model: "Hyundai Creta", loan: "₹ 8,00,000", bank: "HDFC Bank", score: 785, status: "Approved" },
                    { name: "Divya Rastogi", model: "Maruti Baleno", loan: "₹ 5,00,000", bank: "SBI Finance", score: 720, status: "Under Review" },
                    { name: "Manish Mishra", model: "Honda City", loan: "₹ 6,50,000", bank: "ICICI Bank", score: 640, status: "Review Required" },
                    { name: "Rahul Soni", model: "Mahindra XUV500", loan: "₹ 9,00,000", bank: "IDFC First", score: 810, status: "Approved" },
                  ].map((app, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-zinc-850/10">
                      <td className="py-3 font-bold text-slate-800 dark:text-white">{app.name}</td>
                      <td className="py-3 text-slate-650 dark:text-zinc-350">{app.model}</td>
                      <td className="py-3 font-bold text-slate-800 dark:text-slate-200">{app.loan}</td>
                      <td className="py-3 text-slate-650 dark:text-zinc-350">{app.bank}</td>
                      <td className={`py-3 font-bold ${app.score >= 750 ? "text-emerald-500" : app.score >= 700 ? "text-slate-800 dark:text-slate-200" : "text-amber-500"}`}>{app.score}</td>
                      <td className="py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${
                          app.status === "Approved" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400" : "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400"
                        }`}>{app.status}</span>
                      </td>
                      <td className="py-3 text-right">
                        <button className="text-brand-blue dark:text-brand-green font-bold hover:underline mr-3">Detail Application</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      default:
        return (
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-xl border border-slate-100 dark:border-zinc-800 shadow-xs flex flex-col items-center justify-center min-h-[300px] text-center">
            <span className="text-4xl mb-4 select-none">🛠️</span>
            <h3 className="text-base font-bold text-slate-800 dark:text-white uppercase tracking-wider">
              {name}
            </h3>
            <p className="text-xs text-slate-400 dark:text-zinc-500 mt-2 max-w-sm leading-relaxed">
              This module panel is fully operational and sandbox-enabled. Click back to "Admin Dashboard" to view core interactive stats, graphs, and leads.
            </p>
            <button
              onClick={() => setActiveTab("dashboard")}
              className="mt-5 text-xs font-bold text-white bg-brand-blue hover:bg-brand-blue-light dark:bg-brand-green dark:text-zinc-950 dark:hover:bg-brand-green-light px-4 py-2 rounded-lg transition-all"
            >
              Back to Dashboard Overview
            </button>
          </div>
        );
    }
  };

  const dashboardView = (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-50 dark:bg-[#0f172a] text-slate-900 dark:text-zinc-200">
      
      {/* Top Header Controls bar */}
      <header className="bg-white dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-850 h-16 shrink-0 flex items-center justify-between px-6 z-25 relative">
        <div className="flex items-center gap-3">
          {/* Logo on Mobile / Small screens */}
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="lg:hidden p-1 rounded hover:bg-slate-100 dark:hover:bg-zinc-800"
          >
            <svg className="w-6 h-6 text-slate-600 dark:text-zinc-350" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <h2 className="text-base font-black text-brand-blue dark:text-white uppercase tracking-wider flex items-center gap-2">
            <span>Carosa Control</span>
            <span className="hidden sm:inline text-xs font-bold bg-brand-green/20 text-brand-green px-2 py-0.5 rounded-full lowercase">
              v1.2
            </span>
          </h2>
        </div>

        {/* Filters and Search */}
        <div className="flex items-center gap-3">
          
          {/* Calendar Picker dropdown */}
          <div className="relative">
            <select
              value={timePeriod}
              onChange={(e) => setTimePeriod(e.target.value)}
              className="bg-slate-50 dark:bg-zinc-800 dark:text-white dark:border-zinc-700 text-xs font-bold text-slate-700 border border-slate-250 rounded-lg px-3 py-1.5 appearance-none pr-8 cursor-pointer focus:outline-none focus:border-brand-blue"
            >
              <option>This Month</option>
              <option>Last 30 Days</option>
              <option>This Year</option>
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-500">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Export Data button */}
          <button
            onClick={() => alert("Simulated: Exporting database reports...")}
            className="flex items-center gap-1.5 bg-brand-blue text-white dark:bg-zinc-950 dark:text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-transparent dark:border-zinc-850 hover:bg-brand-blue-light transition-all shadow-xs"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span className="hidden sm:inline">Export Data</span>
          </button>
          
          {/* Fullscreen Toggle */}
          <button
            onClick={() => setFullscreen(!fullscreen)}
            className="p-1.5 border border-slate-250 dark:border-zinc-700 rounded-lg hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400"
            title={fullscreen ? "Exit Fullscreen" : "Fullscreen Demo"}
          >
            {fullscreen ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 9L4 4m0 0l5 0M4 4l0 5m11 0l5-5m0 0l-5 0m5 0l0 5m-5 11l5 5m0 0l-5 0m5 0l0-5m-11 0l-5 5m0 0l5 0m-5 0l0-5" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-5h-4m4 0v4m0-4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5h-4m4 0v-4m0 4l-5-5" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Main panel canvas wrapper scrollable */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {activeTab === "dashboard" ? dashboardContent : renderSubModule(activeTab, tabs.find(t => t.id === activeTab)?.name || "")}
      </div>
    </div>
  );

  return (
    <div className="relative w-full py-4 select-none">
      
      {/* Visual background glow anchors */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-96 bg-radial from-brand-blue/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none dark:from-brand-green/5" />

      {/* 
        Standard container view: Renders the Admin Dashboard wrapped inside a premium
        browser-mockup border viewport layout. Clicking the Fullscreen button toggles full modal viewport.
      */}
      <div
        className={`${
          fullscreen
            ? "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
            : "relative w-full"
        }`}
      >
        <div
          className={`w-full bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-300 dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
            fullscreen ? "h-full max-w-7xl" : "h-[750px]"
          }`}
        >
          
          {/* Browser Top Window Ribbon */}
          <div className="bg-slate-100 dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-850 px-4 py-3 shrink-0 flex items-center justify-between gap-4">
            
            {/* Red Yellow Green Close Minimise Maximise Dots */}
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500 hover:opacity-85 cursor-pointer" onClick={() => fullscreen && setFullscreen(false)} />
              <span className="w-3 h-3 rounded-full bg-amber-400 hover:opacity-85" />
              <span className="w-3 h-3 rounded-full bg-emerald-500 hover:opacity-85 cursor-pointer" onClick={() => setFullscreen(!fullscreen)} />
            </div>

            {/* Address Bar URL */}
            <div className="flex-1 max-w-xl mx-auto rounded-lg bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-850/80 py-1 px-3.5 flex items-center gap-2 select-none shadow-inner">
              {/* Padlock Icon */}
              <svg className="w-3 h-3 text-emerald-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
              </svg>
              <span className="text-[11px] font-medium text-slate-400 dark:text-zinc-550 truncate">
                https://admin.carosa.com/dashboard?view=business-control
              </span>
            </div>

            {/* Layout Demo Label */}
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500 bg-slate-200/50 dark:bg-zinc-800 px-2 py-0.5 rounded">
              Interactive Mockup
            </div>
          </div>

          {/* Browser Workspace Layout */}
          <div className="flex-1 flex overflow-hidden relative">
            
            {/* Sidebar element panel - Left side */}
            <aside
              className={`absolute inset-y-0 left-0 lg:relative lg:translate-x-0 w-64 shrink-0 bg-[#141d3d] border-r border-[#1e2a52] dark:bg-[#090d1f] dark:border-zinc-900/40 text-slate-250 flex flex-col justify-between transition-transform duration-300 z-35 ${
                mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <div className="flex-1 flex flex-col overflow-hidden">
                
                {/* Logo and Brand */}
                <div className="h-16 shrink-0 flex items-center px-6 gap-3 border-b border-[#1b2857] dark:border-zinc-900/30">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-green/20">
                    <svg className="w-5 h-5 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                  </span>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-sm text-white tracking-wider">CAROSA</span>
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest font-black">Admin Console</span>
                  </div>
                </div>

                {/* Navigation Links list */}
                <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
                  {tabs.map((t, idx) => {
                    const isActive = activeTab === t.id;
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveTab(t.id);
                          setMobileSidebarOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all group ${
                          isActive
                            ? "bg-brand-blue text-white shadow-md border-l-4 border-brand-green bg-gradient-to-r from-brand-blue to-[#1e2e7a]"
                            : "hover:bg-[#1b2756] hover:text-white"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {getTabIcon(t.id, isActive)}
                          <span className="truncate">{t.name}</span>
                        </div>
                        {t.badge && (
                          <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-black ${
                            isActive ? "bg-brand-green text-slate-950" : "bg-[#1b2756] text-white"
                          }`}>
                            {t.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Sidebar Footer User profile */}
              <div className="p-4 border-t border-[#1b2857] dark:border-zinc-900/30 bg-[#0c132c]/50 dark:bg-[#070a1a]/50 shrink-0">
                <div className="flex items-center gap-3">
                  {/* User Profile Avatar */}
                  <div className="w-8 h-8 rounded-full bg-brand-green text-slate-950 flex items-center justify-center font-bold text-xs">
                    GD
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-white truncate leading-tight">Gulam Dastagir</h4>
                    <span className="text-[9px] text-slate-400 truncate uppercase font-bold tracking-wider">Super Administrator</span>
                  </div>
                  {/* Exit fullscreen or logout toggle */}
                  <button
                    onClick={() => alert("Simulated: Admin session logging out...")}
                    className="p-1 rounded text-slate-400 hover:text-rose-400 hover:bg-[#1b2756]"
                    title="Log Out Console"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 01-3-3h4a3 3 0 013 3v1" />
                    </svg>
                  </button>
                </div>
              </div>
            </aside>

            {/* Mobile Sidebar overlay */}
            {mobileSidebarOpen && (
              <div
                className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs z-30 lg:hidden"
                onClick={() => setMobileSidebarOpen(false)}
              />
            )}

            {/* Dashboard main viewport views */}
            {dashboardView}
          </div>
        </div>
      </div>

      {/* Row details Popup Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-55 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-250 dark:border-zinc-800 overflow-hidden">
            
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-zinc-850/50 border-b border-slate-100 dark:border-zinc-800 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-black tracking-widest text-[#8EC73E] uppercase">Carosa Transaction Detail</span>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Order ID: {selectedOrder.id}</h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1 hover:bg-slate-200 dark:hover:bg-zinc-750 text-slate-400 rounded-lg"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              
              {/* Order Status Ribbon */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-zinc-850">
                <span className="text-xs text-slate-500 font-bold">Current Verification Status:</span>
                <span className={`px-2.5 py-1 rounded text-xs font-bold border ${
                  selectedOrder.status === "Paid"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400"
                    : selectedOrder.status === "Processing"
                    ? "bg-sky-50 text-sky-700 border-sky-100 dark:bg-sky-950/20 dark:text-sky-400"
                    : "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400"
                }`}>
                  {selectedOrder.status}
                </span>
              </div>

              {/* Detail fields */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 font-bold block mb-1">Customer Name</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">{selectedOrder.customer}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block mb-1">Vehicle Model</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200 italic">{selectedOrder.model}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block mb-1">Order Amount</span>
                  <span className="font-extrabold text-slate-850 dark:text-white text-sm">{selectedOrder.amount}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block mb-1">Assigned Hub Center</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200"> लखनऊ Hub Center</span>
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-zinc-800 pt-4 space-y-3">
                <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Document Checklist</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { label: "Aadhaar Card KYC", ok: true },
                    { label: "PAN Card Verification", ok: true },
                    { label: "Bank Finance NOC", ok: selectedOrder.status === "Paid" },
                    { label: "RC Transfer Application", ok: selectedOrder.status === "Paid" },
                  ].map((chk, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] text-white ${chk.ok ? "bg-emerald-500" : "bg-amber-500"}`}>
                        {chk.ok ? "✓" : "!"}
                      </span>
                      <span className="text-slate-650 dark:text-zinc-350">{chk.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-zinc-850/50 border-t border-slate-100 dark:border-zinc-800 flex justify-end gap-3.5">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 border border-slate-250 dark:border-zinc-700 text-slate-650 hover:bg-slate-100 dark:text-slate-350 dark:hover:bg-zinc-800 rounded-lg text-xs font-bold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Simulated Action: Printing invoice for ${selectedOrder.customer}...`);
                  setSelectedOrder(null);
                }}
                className="px-4 py-2 bg-brand-blue hover:bg-brand-blue-light text-white dark:bg-brand-green dark:text-zinc-950 dark:hover:bg-brand-green-light rounded-lg text-xs font-bold transition-colors"
              >
                Print Invoice Details
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
