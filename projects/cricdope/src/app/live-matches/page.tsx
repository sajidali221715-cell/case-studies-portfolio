"use client";

import { AppHeader } from "@/components/AppHeader";
import { ContentShell } from "@/components/ContentShell";
import { MatchCard } from "@/components/cards/MatchCard";
import { liveMatches, upcomingMatches } from "@/lib/dummy-data";

export default function LiveMatchesPage() {
  return (
    <ContentShell>
      <AppHeader title="Matches" subtitle="Live and upcoming fixtures" />
      <section className="mb-7 hidden items-end justify-between gap-6 md:flex">
        <div>
          <p className="text-xs font-black uppercase text-[#FF8AA8]">Match center</p>
          <h1 className="mt-2 text-4xl font-black text-[#11121A] lg:text-5xl">Live cricket fixtures</h1>
          <p className="mt-2 text-sm font-semibold text-[#6d627b] lg:text-base">Track live, upcoming, and finished games across formats.</p>
        </div>
        <div className="rounded-2xl bg-white px-5 py-4 text-right shadow-lg shadow-black/10 ring-1 ring-black/5">
          <p className="text-2xl font-black text-[#2B0057]">12</p>
          <p className="text-xs font-black uppercase text-[#8b8794]">Matches today</p>
        </div>
      </section>
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="mb-5 flex rounded-2xl bg-white p-1 text-xs font-black text-[#2B0057] shadow-lg shadow-black/10 ring-1 ring-black/5 lg:flex-col lg:gap-1">
            <span className="flex-1 rounded-xl bg-[#FF2E63] py-3 text-center text-white">Live</span>
            <span className="flex-1 py-3 text-center text-[#6d627b]">Upcoming</span>
            <span className="flex-1 py-3 text-center text-[#6d627b]">Finished</span>
          </div>
          <div className="hidden rounded-2xl bg-white p-4 text-[#11121A] shadow-lg shadow-black/10 ring-1 ring-black/5 lg:block">
            <h2 className="text-lg font-black">Filters</h2>
            <div className="mt-4 space-y-2 text-xs font-black">
              {["International", "T20", "ODI", "Tests"].map((filter) => (
                <span key={filter} className="block rounded-xl bg-[#F6F1FF] px-3 py-3 text-[#2B0057]">{filter}</span>
              ))}
            </div>
          </div>
        </aside>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {liveMatches.concat(upcomingMatches, upcomingMatches).map((match, index) => (
            <MatchCard key={`${match.id}-${index}`} match={match} />
          ))}
        </section>
      </div>
    </ContentShell>
  );
}
