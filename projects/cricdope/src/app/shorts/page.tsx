"use client";

import { AppHeader } from "@/components/AppHeader";
import { ContentShell } from "@/components/ContentShell";
import { ShortsCard } from "@/components/cards/ShortsCard";
import { shorts } from "@/lib/dummy-data";

export default function ShortsPage() {
  return (
    <ContentShell>
      <AppHeader title="Shorts" subtitle="Swipe cricket highlights" />
      <section className="mb-7 hidden overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#6A00FF_0%,#2B0057_54%,#FF2E63_120%)] p-8 shadow-2xl shadow-black/30 md:block">
        <p className="text-xs font-black uppercase text-[#FF8AA8]">Cricdope Shorts</p>
        <h1 className="mt-2 text-5xl font-black text-white">Reels-style cricket highlights</h1>
        <p className="mt-3 max-w-2xl text-base font-semibold leading-7 text-white/72">Fast match moments, player clips, and fan edits arranged for widescreen discovery.</p>
      </section>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shorts.concat(shorts).map((item, index) => (
            <ShortsCard key={`${item.id}-${index}`} item={item} />
          ))}
        </section>
        <aside className="hidden space-y-4 xl:block xl:sticky xl:top-28 xl:self-start">
          {["Trending now", "India edits", "Fantasy picks"].map((label, index) => (
            <div key={label} className="rounded-2xl bg-white p-4 text-[#1A0033] shadow-xl shadow-black/20">
              <p className="text-[10px] font-black uppercase text-[#FF2E63]">Channel {index + 1}</p>
              <h2 className="mt-2 text-lg font-black">{label}</h2>
              <p className="mt-2 text-sm font-semibold text-[#6d627b]">Fresh clips curated from live match momentum.</p>
            </div>
          ))}
        </aside>
      </div>
    </ContentShell>
  );
}
