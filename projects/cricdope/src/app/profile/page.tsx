"use client";

import Link from "next/link";
import { Bell, CreditCard, LogOut, Settings, User } from "lucide-react";
import { ContentShell } from "@/components/ContentShell";

const rows = [
  ["Email", "fan@cricdope.com"],
  ["Favourite team", "India"],
  ["Alerts", "Enabled"],
  ["Plan", "Premium"],
];

export default function ProfilePage() {
  return (
    <ContentShell>
      <section className="mb-5 overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#6A00FF_0%,#2B0057_55%,#FF2E63_125%)] px-5 py-7 text-center shadow-2xl shadow-black/35">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-white/20 text-2xl font-black text-white">SA</div>
        <h1 className="mt-3 text-2xl font-black text-white">Sajid Ali</h1>
        <p className="text-xs font-semibold text-white/72">Premium member since March 2025</p>
      </section>

      <section className="mb-5 rounded-2xl bg-white p-4 shadow-xl shadow-black/20">
        <h2 className="mb-3 text-base font-black text-[#1A0033]">Account Details</h2>
        <div className="overflow-hidden rounded-xl border border-[#ece7f5] text-xs">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between border-b border-[#ece7f5] px-3 py-3 last:border-b-0">
              <span className="font-bold text-[#8b8794]">{label}</span>
              <span className="font-black text-[#1A0033]">{value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        {[
          [CreditCard, "Manage Subscription", "/premium"],
          [Bell, "Notification Settings", "/profile"],
          [Settings, "App Settings", "/profile"],
          [User, "Edit Profile", "/profile"],
          [LogOut, "Logout", "/login"],
        ].map(([Icon, label, href]) => (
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
