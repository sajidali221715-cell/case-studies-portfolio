"use client";

import Link from "next/link";
import { BarChart3, Crown, MessageCircle, PlayCircle, Trophy, User } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { ContentShell } from "@/components/ContentShell";

const menu = [
  [Trophy, "Match Listing", "/live-matches"],
  [BarChart3, "Prediction", "/predictions"],
  [MessageCircle, "Commentary", "/commentary"],
  [PlayCircle, "Shorts", "/shorts"],
  [Crown, "Premium Subscription", "/premium"],
  [User, "User Profile", "/profile"],
];

export default function MorePage() {
  return (
    <ContentShell>
      <AppHeader title="More Menu" subtitle="All Cricdope screens" />
      <section className="grid gap-3">
        {menu.map(([Icon, label, href]) => (
          <Link key={label as string} href={href as string} className="flex items-center justify-between rounded-2xl bg-white px-4 py-4 shadow-lg shadow-black/15">
            <span className="flex items-center gap-3 text-sm font-black text-[#1A0033]">
              <Icon className="h-5 w-5 text-[#FF2E63]" />
              {label as string}
            </span>
            <span className="text-[#8b8794]">›</span>
          </Link>
        ))}
      </section>
    </ContentShell>
  );
}
