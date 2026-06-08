"use client";

import Link from "next/link";
import { BarChart3, Bell, Bolt, Home, ShieldCheck, Sparkles, UserCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Live", href: "/live-matches", icon: Bolt },
  { label: "Predictions", href: "/predictions", icon: BarChart3 },
  { label: "Shorts", href: "/shorts", icon: Sparkles },
  { label: "News", href: "/news/news-1", icon: ShieldCheck },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-40 hidden w-full border-b border-white/10 bg-[#140027]/88 shadow-[0_16px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl md:block"
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-5 px-6 py-4 lg:px-8">
        <Link href="/" className="group flex items-center gap-3 text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 via-violet-600 to-indigo-700 text-lg font-black shadow-lg shadow-fuchsia-500/20">
            C
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-fuchsia-300/90">Cricdope</p>
            <p className="text-xs text-slate-400">Cricket analytics reimagined</p>
          </div>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-2 lg:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-fuchsia-400/30 hover:bg-white/10 xl:px-5"
              >
                <Icon className="h-4 w-4 text-fuchsia-300 transition group-hover:text-fuchsia-100" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/premium"
            className="hidden rounded-full border border-[#FF2E63]/40 bg-[#FF2E63]/12 px-5 py-3 text-sm font-black text-[#FFB0C4] transition hover:bg-[#FF2E63]/20 lg:inline-flex"
          >
            Go Premium
          </Link>
          <button className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/15" aria-label="Notifications">
            <Bell className="h-5 w-5" />
          </button>
          <Button asChild>
            <Link href="/login" className="inline-flex items-center gap-2">
              <UserCircle className="h-4 w-4" />
              Login
            </Link>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
