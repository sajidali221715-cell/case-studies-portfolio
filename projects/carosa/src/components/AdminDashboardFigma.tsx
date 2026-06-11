"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
} from "recharts";
import {
  LayoutDashboard,
  MapPin,
  Building,
  Car,
  ShieldAlert,
  Users,
  TrendingUp,
  ClipboardCheck,
  Tag,
  Key,
  ShoppingCart,
  DollarSign,
  ShieldCheck,
  Wrench,
  Megaphone,
  Gift,
  CreditCard,
  Newspaper,
  Scale,
  MessageSquare,
  FileCode,
  BarChart3,
  UserCheck,
  Bell,
  Lock,
  Menu,
  X,
  ChevronRight,
  Filter,
  Download,
  Calendar,
  Search,
} from "lucide-react";

// Sidebar Item Structure
interface SidebarItem {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  hasDropdown?: boolean;
}

// Order Structure
interface Order {
  id: string;
  customer: string;
  model: string;
  amount: string;
  status: "Paid" | "Pending" | "Processing";
}

export default function AdminDashboardFigma() {
  const [activeTab, setActiveTab] = useState<string>("Admin Dashboard");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sidebar Menu Items
  const sidebarItems: SidebarItem[] = [
    { name: "Admin Dashboard", icon: LayoutDashboard },
    { name: "Carosa Drive Hub", icon: MapPin, badge: 3 },
    { name: "Dealer Management", icon: Building },
    { name: "Inventory Management", icon: Car, hasDropdown: true },
    { name: "Inspection & PDI", icon: ShieldAlert },
    { name: "Customer Management", icon: Users },
    { name: "Lead Management", icon: TrendingUp },
    { name: "Requirement Fulfillment", icon: ClipboardCheck },
    { name: "Best Offer Management", icon: Tag, hasDropdown: true },
    { name: "Test Drive & Delivery Management", icon: Key, hasDropdown: true },
    { name: "Order Management", icon: ShoppingCart },
    { name: "Loan & Finance", icon: DollarSign, hasDropdown: true, badge: 5 },
    { name: "Auto Insurance", icon: ShieldCheck },
    { name: "Carosa Care", icon: Wrench, hasDropdown: true },
    { name: "Marketing & SEO", icon: Megaphone },
    { name: "Deals & Offers", icon: Gift },
    { name: "Billing & Payment", icon: CreditCard, hasDropdown: true },
    { name: "News & Blog", icon: Newspaper, hasDropdown: true },
    { name: "Company & Legal", icon: Scale },
    { name: "Support & Feedback", icon: MessageSquare },
    { name: "Content Management", icon: FileCode },
    { name: "Reports & Analysis", icon: BarChart3 },
    { name: "Employee Management", icon: UserCheck },
    { name: "Notifications & Communication", icon: Bell },
    { name: "Audit Logs & Security", icon: Lock },
  ];

  // 12 Stats Cards
  const stats = [
    { title: "Total Active Dealer", value: "216", change: "+12", icon: Building },
    { title: "Total Listing", value: "1,284", change: "+84", icon: Car },
    { title: "Total Listed GMV", value: "₹142.7L", change: "+₹18.2L", icon: DollarSign },
    { title: "Total Inspected Listings", value: "5,320", change: "+246", icon: ShieldCheck },
    { title: "Average Listings Per Dealer", value: "5.9", change: "+0.4", icon: TrendingUp },
    { title: "Total Leads", value: "24,860", change: "+1,205", icon: Users },
    { title: "Total Best Offer", value: "3,412", change: "+312", icon: Tag },
    { title: "Total Booking", value: "1,086", change: "+45", icon: ShoppingCart },
    { title: "Total Test Drive", value: "2,154", change: "+180", icon: Key },
    { title: "Total Cancel Test Drive", value: "186", change: "-8", icon: X },
    { title: "Total Car Order", value: "932", change: "+42", icon: ShoppingCart },
    { title: "Total Revenue", value: "₹18.6L", change: "+₹2.4L", icon: DollarSign },
  ];

  // Doughnut Chart Data (Inventory Mix: Sedan 27, SUV 36, Hatchback 10, Luxury 17) -> total 90
  const inventoryMixData = [
    { name: "SUV", value: 36, color: "#1E3A8A" },
    { name: "Sedan", value: 27, color: "#8EC73E" },
    { name: "Luxury", value: 17, color: "#3B82F6" },
    { name: "Hatchback", value: 10, color: "#F59E0B" },
  ];

  // Sold GMV Data (Monthly in L)
  const gmvData = [
    { name: "Jul", value: 26 },
    { name: "Aug", value: 40 },
    { name: "Sep", value: 20 },
    { name: "Oct", value: 6 },
  ];

  // Revenue by Week spline data
  const weeklyRevenueData = [
    { name: "Wk27", value: 32 },
    { name: "Wk28", value: 45 },
    { name: "Wk29", value: 28 },
    { name: "Wk30", value: 8 },
    { name: "Wk31", value: 30 },
    { name: "Wk32", value: 68 },
    { name: "Wk33", value: 82 },
    { name: "Wk34", value: 48 },
    { name: "Wk35", value: 22 },
    { name: "Wk36", value: 66 },
    { name: "Wk37", value: 38 },
    { name: "Wk38", value: 44 },
  ];

  // Active Listings weekly (Mon to Sun)
  const activeListingsData = [
    { name: "Mon", value: 24 },
    { name: "Tue", value: 42 },
    { name: "Wed", value: 20 },
    { name: "Thu", value: 5 },
    { name: "Fri", value: 24 },
    { name: "Sat", value: 68 },
    { name: "Sun", value: 80 },
  ];

  // Inspected Listings daily (Mon to Sun)
  const inspectedListingsData = [
    { name: "Mon", value: 20 },
    { name: "Tue", value: 41 },
    { name: "Wed", value: 19 },
    { name: "Thu", value: 4 },
    { name: "Fri", value: 21 },
    { name: "Sat", value: 66 },
    { name: "Sun", value: 78 },
  ];

  // Orders per Hub Horizontal
  const hubOrdersData = [
    { name: "Drive Hub VNS", value: 25 },
    { name: "Drive Hub BBR", value: 40 },
    { name: "Drive Hub PAT", value: 18 },
  ];

  // Recent Orders Data
  const recentOrders: Order[] = [
    { id: "CRS-10482", customer: "Rohit Sharma", model: "Hyundai Creta 2022", amount: "₹ 10,20,000", status: "Paid" },
    { id: "CRS-10483", customer: "Sneha Verma", model: "Maruti Baleno 2021", amount: "₹ 10,20,000", status: "Paid" },
    { id: "CRS-10484", customer: "Sneha Verma", model: "Maruti Baleno 2021", amount: "₹ 10,20,000", status: "Processing" },
    { id: "CRS-10485", customer: "Sneha Verma", model: "Maruti Baleno 2021", amount: "₹ 10,20,000", status: "Pending" },
    { id: "CRS-10486", customer: "Sneha Verma", model: "Maruti Baleno 2021", amount: "₹ 10,20,000", status: "Processing" },
  ];

  // Animation variants
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, duration: 0.4 },
    },
  };

  const itemVariants: any = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
  };

  // Sidebar element
  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-[#243E9B] text-white">
      {/* Brand area */}
      <div className="h-16 flex items-center px-6 border-b border-white/10 shrink-0 gap-3">
        <span className="flex items-center justify-center w-8 h-8 rounded bg-white/10">
          <Car className="w-5 h-5 text-white" />
        </span>
        <div className="flex flex-col">
          <span className="font-extrabold text-sm tracking-wider">CAROSA</span>
          <span className="text-[9px] uppercase tracking-widest opacity-60">Admin Dashboard</span>
        </div>
      </div>

      {/* Sidebar Items navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-4 custom-scrollbar">
        {sidebarItems.map((item, idx) => {
          const isActive = activeTab === item.name;
          const Icon = item.icon;
          return (
            <motion.button
              key={idx}
              whileHover={{ x: 4 }}
              onClick={() => {
                setActiveTab(item.name);
                setIsMobileDrawerOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-bold transition-all relative ${
                isActive
                  ? "bg-[#3C57C7] text-white shadow"
                  : "hover:bg-[#2D4BB8] text-white/90"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0 text-white/85" />
                <span className="truncate">{item.name}</span>
              </div>
              
              <div className="flex items-center gap-1.5 shrink-0">
                {item.badge && (
                  <span className="px-1.5 py-0.5 rounded-full text-[9px] font-black bg-[#8EC73E] text-slate-950">
                    {item.badge}
                  </span>
                )}
                {item.hasDropdown && (
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isActive ? "rotate-90" : ""}`} />
                )}
              </div>
            </motion.button>
          );
        })}
      </nav>

      {/* Sidebar footer user info */}
      <div className="p-4 border-t border-white/10 shrink-0 bg-black/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#8EC73E] text-slate-950 flex items-center justify-center font-bold text-xs shrink-0">
            GD
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-white truncate">Gulam Dastagir</h4>
            <span className="text-[9px] opacity-60 truncate block">Admin Access</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative w-full max-w-[1440px] mx-auto flex flex-col lg:flex-row min-h-[850px] bg-gradient-to-br from-[#F8FAFF] to-[#EEF3FF] rounded-3xl border border-slate-200 dark:border-zinc-850 shadow-2xl overflow-hidden font-sans">
      
      {/* 
        ====================================================
        LEFT COLUMN SIDEBAR
        ====================================================
      */}
      {/* Desktop Sidebar: Sticky on desktop */}
      <aside className="hidden lg:block w-[260px] shrink-0 sticky top-0 h-[850px] border-r border-slate-200">
        {renderSidebarContent()}
      </aside>

      {/* Tablet Collapsed Sidebar view */}
      <div className="lg:hidden shrink-0 flex items-center justify-between px-6 py-4 bg-[#243E9B] text-white">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMobileDrawerOpen(!isMobileDrawerOpen)}
            className="p-1 rounded hover:bg-white/10"
          >
            <Menu className="w-6 h-6" />
          </button>
          <span className="font-extrabold text-sm tracking-wider uppercase">Carosa Console</span>
        </div>
        <span className="text-xs font-bold bg-[#8EC73E] text-slate-950 px-2.5 py-0.5 rounded-full select-none">
          Active: {activeTab}
        </span>
      </div>

      {/* Tablet/Mobile slide-out drawer */}
      <AnimatePresence>
        {isMobileDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileDrawerOpen(false)}
              className="fixed inset-0 bg-slate-900 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0.1, duration: 0.4 }}
              className="fixed inset-y-0 left-0 w-64 z-50 lg:hidden shadow-2xl border-r border-slate-200"
            >
              <div className="absolute right-4 top-4 z-55">
                <button
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="p-1 rounded bg-black/10 text-white hover:bg-black/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {renderSidebarContent()}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 
        ====================================================
        RIGHT COLUMN DASHBOARD CONTENT
        ====================================================
      */}
      <main className="flex-1 min-w-0 p-6 sm:p-8 flex flex-col justify-between">
        
        {/* Main Content Layout Wrapper */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Dashboard Header toolbar */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#243E9B] uppercase tracking-wider">
                {activeTab} Overview
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Real-time control parameters and system insights
              </p>
            </div>
            
            {/* Actions Filters bar */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <button className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-650 hover:bg-slate-50 transition-colors shadow-xs">
                  <Calendar className="w-3.5 h-3.5 text-[#243E9B]" />
                  <span>This Month</span>
                </button>
              </div>

              <button className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-650 hover:bg-slate-50 transition-colors shadow-xs">
                <Filter className="w-3.5 h-3.5 text-[#243E9B]" />
                <span>Filter</span>
              </button>

              <button className="flex items-center gap-1.5 bg-[#243E9B] text-white rounded-lg px-3 py-2 text-xs font-bold hover:bg-[#2D4BB8] transition-colors shadow-xs">
                <Download className="w-3.5 h-3.5" />
                <span>Export Data</span>
              </button>
            </div>
          </div>

          {activeTab === "Admin Dashboard" ? (
            <>
              {/* 1. Analytics Cards Grid: 12 stats */}
              <motion.div
                variants={containerVariants}
                className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4"
              >
                {stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      whileHover={{ y: -4 }}
                      className="bg-white p-4 rounded-xl shadow-xs border border-slate-100/80 hover:shadow-md transition-all duration-300 flex flex-col justify-between min-h-[105px]"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-snug">
                          {stat.title}
                        </span>
                        <span className="p-1 rounded-lg bg-[#243E9B]/5">
                          <Icon className="w-4 h-4 text-[#243E9B]" />
                        </span>
                      </div>
                      <div className="mt-2">
                        <h4 className="text-base sm:text-lg font-black text-slate-800 leading-none">
                          {stat.value}
                        </h4>
                        <span className={`text-[9px] font-extrabold mt-1 inline-block ${
                          stat.change.startsWith("-") ? "text-rose-500" : "text-emerald-500"
                        }`}>
                          {stat.change}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* 2. Charts Sections: Row 1 (Mix / GMV) */}
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 xl:grid-cols-12 gap-6"
              >
                {/* Inventory Mix Doughnut Chart */}
                <div className="xl:col-span-5 bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-center">
                    <h3 className="text-xs font-black uppercase text-slate-700 tracking-wider">
                      Inventory Mix
                    </h3>
                    <span className="text-[10px] text-slate-400 font-bold">Total: 90 Units</span>
                  </div>

                  <div className="h-48 flex items-center justify-center relative">
                    {mounted && (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={inventoryMixData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {inventoryMixData.map((entry, idx) => (
                              <Cell key={`cell-${idx}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1e293b",
                              border: "none",
                              borderRadius: "6px",
                              fontSize: "11px",
                              color: "white",
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-3xl font-black text-slate-800">90</span>
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Vehicles</span>
                    </div>
                  </div>

                  {/* Legends */}
                  <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-50 text-[10px] font-bold text-slate-650">
                    {inventoryMixData.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                        <span>{item.name}: {item.value} ({Math.round((item.value / 90) * 100)}%)</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sold GMV Bar Chart */}
                <div className="xl:col-span-7 bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-center">
                    <h3 className="text-xs font-black uppercase text-slate-700 tracking-wider">
                      Sold GMV
                    </h3>
                    <span className="text-[9px] text-slate-400 font-bold">Demo data (₹ Lakhs)</span>
                  </div>

                  <div className="h-56">
                    {mounted && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={gmvData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" tick={{ fontSize: 10, fontWeight: 700, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fontSize: 10, fontWeight: 700, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1e293b",
                              border: "none",
                              borderRadius: "6px",
                              fontSize: "11px",
                              color: "white",
                            }}
                          />
                          <Bar dataKey="value" fill="#243E9B" radius={[4, 4, 0, 0]} maxBarSize={45}>
                            {gmvData.map((entry, idx) => (
                              <Cell
                                key={`cell-${idx}`}
                                fill={idx === 1 ? "#8EC73E" : "#243E9B"}
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* 3. Revenue by Week Spline Wave Chart */}
              <motion.div
                variants={itemVariants}
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs"
              >
                <div className="border-b border-slate-100 pb-3 mb-6 flex justify-between items-center">
                  <h3 className="text-xs font-black uppercase text-slate-700 tracking-wider">
                    Revenue by Week
                  </h3>
                  <span className="text-[9px] text-slate-400 font-bold">Demo data (₹ Lakhs)</span>
                </div>

                <div className="h-64">
                  {mounted && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={weeklyRevenueData} margin={{ top: 10, right: 20, left: -15, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" tick={{ fontSize: 10, fontWeight: 700, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 10, fontWeight: 700, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1e293b",
                            border: "none",
                            borderRadius: "6px",
                            fontSize: "11px",
                            color: "white",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke="#243E9B"
                          strokeWidth={3}
                          dot={{ r: 4, strokeWidth: 2, fill: "#ffffff" }}
                          activeDot={{ r: 6, fill: "#8EC73E" }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </motion.div>

              {/* 4. Charts Row 3: Active Listings, Inspected Listings, Hub comparison */}
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {/* Active Listings Weekly Line */}
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <div className="border-b border-slate-50 pb-2 mb-3 flex justify-between items-center">
                    <h4 className="text-xs font-black uppercase text-slate-700 tracking-wider">
                      Active Listings
                    </h4>
                    <span className="text-[9px] text-slate-400 font-bold">Weekly</span>
                  </div>
                  <div className="h-36">
                    {mounted && (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={activeListingsData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                          <XAxis dataKey="name" tick={{ fontSize: 9, fontWeight: 700, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fontSize: 9, fontWeight: 700, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                          <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#8EC73E"
                            strokeWidth={2.5}
                            dot={{ r: 2 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* Inspected Listings Weekly Bars */}
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <div className="border-b border-slate-50 pb-2 mb-3 flex justify-between items-center">
                    <h4 className="text-xs font-black uppercase text-slate-700 tracking-wider">
                      Inspected Listings
                    </h4>
                    <span className="text-[9px] text-slate-400 font-bold">Weekly</span>
                  </div>
                  <div className="h-36">
                    {mounted && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={inspectedListingsData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                          <XAxis dataKey="name" tick={{ fontSize: 9, fontWeight: 700, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fontSize: 9, fontWeight: 700, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                          <Bar dataKey="value" fill="#8EC73E" radius={[2, 2, 0, 0]} maxBarSize={15} />
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* Orders per Drive Hub progress comparison */}
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <div className="border-b border-slate-50 pb-2 mb-3 flex justify-between items-center">
                    <h4 className="text-xs font-black uppercase text-slate-700 tracking-wider">
                      Orders per Drive Hub
                    </h4>
                    <span className="text-[9px] text-slate-400 font-bold">Last 30d</span>
                  </div>
                  <div className="space-y-4 py-2">
                    {hubOrdersData.map((hub, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-[10px] font-bold text-slate-700">
                          <span>{hub.name}</span>
                          <span>{hub.value} Orders</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#243E9B] rounded-full"
                            style={{ width: `${(hub.value / 40) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* 5. Recent Orders Table */}
              <motion.div
                variants={itemVariants}
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs"
              >
                <div className="border-b border-slate-100 pb-3 mb-4">
                  <h3 className="text-xs font-black uppercase text-slate-700 tracking-wider">
                    Recent Orders
                  </h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left border-collapse text-xs font-semibold">
                    <thead>
                      <tr className="border-b border-slate-100 text-[10px] text-slate-400 uppercase tracking-wider">
                        <th className="py-3 px-2">Order ID</th>
                        <th className="py-3 px-2">Customer</th>
                        <th className="py-3 px-2">Model</th>
                        <th className="py-3 px-2">Amount</th>
                        <th className="py-3 px-2">Status</th>
                        <th className="py-3 px-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 text-slate-650">
                      {recentOrders.map((ord, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-3 px-2 font-bold text-slate-800">{ord.id}</td>
                          <td className="py-3 px-2">{ord.customer}</td>
                          <td className="py-3 px-2 italic">{ord.model}</td>
                          <td className="py-3 px-2 font-bold text-slate-700">{ord.amount}</td>
                          <td className="py-3 px-2">
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-black ${
                              ord.status === "Paid"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                                : ord.status === "Processing"
                                ? "bg-blue-50 text-blue-700 border border-blue-100"
                                : "bg-amber-50 text-amber-700 border border-amber-100"
                            }`}>
                              {ord.status}
                            </span>
                          </td>
                          <td className="py-3 px-2 text-right">
                            <button className="text-[10px] font-bold text-[#243E9B] hover:underline">
                              Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </>
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center justify-center text-center min-h-[400px]">
              <span className="text-4xl mb-4 select-none">🛠️</span>
              <h3 className="text-sm font-black text-slate-700 uppercase tracking-wider">
                {activeTab} Workspace
              </h3>
              <p className="text-xs text-slate-400 mt-2 max-w-sm leading-relaxed">
                This panel is active and configured. Navigate back to "Admin Dashboard" to view the interactive statistics, Recharts graphs, and recent orders.
              </p>
              <button
                onClick={() => setActiveTab("Admin Dashboard")}
                className="mt-6 text-xs font-bold text-white bg-[#243E9B] hover:bg-[#2D4BB8] px-5 py-2.5 rounded-lg transition-colors shadow-xs"
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </motion.div>

        {/* Small branding footer */}
        <div className="mt-8 pt-4 border-t border-slate-150 text-[10px] text-slate-400 font-bold flex justify-between items-center">
          <span>&copy; {new Date().getFullYear()} Carosa Admin Portal</span>
          <span>Version 1.2 • Super Admin Console</span>
        </div>
      </main>
    </div>
  );
}
