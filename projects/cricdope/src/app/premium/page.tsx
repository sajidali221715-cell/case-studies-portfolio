"use client";

import { Crown, Sparkles } from "lucide-react";
import { ContentShell } from "@/components/ContentShell";
import { PremiumPlanCard } from "@/components/cards/PremiumPlanCard";
import { premiumPlans } from "@/lib/dummy-data";

export default function PremiumPage() {
  return (
    <ContentShell>
      <section className="mb-6 overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#6A00FF_0%,#2B0057_48%,#FF2E63_115%)] px-5 py-7 text-center shadow-2xl shadow-black/35 md:px-10 md:py-12 lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:gap-8 lg:text-left">
        <div>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/20 md:h-20 md:w-20 lg:mx-0">
            <Crown className="h-8 w-8 fill-white/25 text-white" />
          </div>
          <p className="mt-4 text-xs font-black uppercase text-[#FF8AA8]">Cricdope Premium</p>
          <h1 className="mt-2 text-[28px] font-black leading-tight text-white md:text-5xl lg:text-6xl">Unlock Winning Insights</h1>
          <p className="mx-auto mt-3 max-w-2xl text-xs font-semibold leading-5 text-white/72 md:text-base md:leading-7 lg:mx-0">Expert predictions, ad-free shorts, fantasy picks and advanced player reports built for serious cricket fans.</p>
        </div>
        <div className="mt-6 hidden rounded-2xl bg-white/14 p-5 ring-1 ring-white/15 lg:block">
          <p className="text-sm font-black text-white/72">Premium win edge</p>
          <p className="mt-2 text-5xl font-black text-white">87%</p>
          <p className="mt-3 text-sm font-semibold leading-6 text-white/70">Model confidence, pitch trends, and fantasy signals in one dashboard.</p>
        </div>
      </section>

      <div className="mb-6 grid grid-cols-3 gap-2 md:gap-4">
        {["Predictions", "No Ads", "Reports"].map((item) => (
          <div key={item} className="rounded-2xl bg-white px-2 py-3 text-center shadow-lg shadow-black/10 ring-1 ring-black/5 md:py-5">
            <Sparkles className="mx-auto h-4 w-4 text-[#FF2E63]" />
            <p className="mt-1 text-[10px] font-black text-[#2B0057] md:text-sm">{item}</p>
          </div>
        ))}
      </div>

      <section className="grid gap-4 lg:grid-cols-3">
        {premiumPlans.map((plan) => (
          <PremiumPlanCard key={plan.id} plan={plan} />
        ))}
      </section>

      <section className="mt-6 overflow-hidden rounded-2xl bg-white text-[#1A0033] shadow-xl shadow-black/20">
        <div className="grid grid-cols-3 bg-[#F6F1FF] px-4 py-3 text-xs font-black uppercase text-[#6A00FF]">
          <span>Benefit</span>
          <span>Free</span>
          <span>Premium</span>
        </div>
        {["Prediction confidence", "Fantasy reports", "Ad-free reels"].map((item) => (
          <div key={item} className="grid grid-cols-3 border-t border-[#ece7f5] px-4 py-3 text-sm font-semibold">
            <span>{item}</span>
            <span className="text-[#8b8794]">Basic</span>
            <span className="font-black text-[#FF2E63]">Included</span>
          </div>
        ))}
      </section>
    </ContentShell>
  );
}
