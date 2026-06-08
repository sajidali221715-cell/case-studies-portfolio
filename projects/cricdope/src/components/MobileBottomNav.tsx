"use client";

import Link from "next/link";
import { Grid2X2, Home, MonitorPlay, Trophy, UserCircle } from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/live-matches", label: "Matches", icon: Trophy },
  { href: "/shorts", label: "Shorts", icon: MonitorPlay },
  { href: "/more", label: "More", icon: Grid2X2 },
  { href: "/profile", label: "Account", icon: UserCircle },
];

export function MobileBottomNav() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 md:hidden">
      <div className="mx-auto flex h-[72px] max-w-[430px] items-center justify-between rounded-[24px] bg-[linear-gradient(135deg,#2B0057_0%,#6A00FF_58%,#FF2E63_120%)] px-4 shadow-2xl shadow-black/45">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="inline-flex h-[54px] min-w-[58px] flex-col items-center justify-center gap-1 rounded-2xl text-[10px] font-semibold text-white/80 transition hover:bg-white/10">
              <span className={item.href === "/" ? "rounded-full bg-[#FF2E63] p-2 text-white shadow-lg shadow-[#FF2E63]/35" : "p-2"}>
                <Icon className="h-5 w-5" />
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
