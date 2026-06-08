import { notFound } from "next/navigation";
import Link from "next/link";
import { BarChart3, ChevronLeft, Newspaper, TrendingUp } from "lucide-react";
import { ContentShell } from "@/components/ContentShell";
import { PlayerStatsCard } from "@/components/cards/PlayerStatsCard";
import { getPlayerById } from "@/lib/dummy-data";

interface PlayerPageProps {
  params: Promise<{ id: string }>;
}

export default async function PlayerPage({ params }: PlayerPageProps) {
  const { id } = await params;
  const player = getPlayerById(id);
  if (!player) {
    notFound();
  }

  return (
    <ContentShell>
      <div className="mb-5 flex items-center gap-3 md:mb-7">
        <Link href="/" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2B0057] shadow-lg shadow-black/10 ring-1 ring-black/5">
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-xl font-black text-[#11121A] md:text-3xl">Player Profile</h1>
          <p className="text-xs font-semibold text-[#6d627b] md:text-sm">{player.team}</p>
        </div>
      </div>
      <section className="mb-6 overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#6A00FF_0%,#2B0057_54%,#FF2E63_120%)] p-6 shadow-2xl shadow-black/30 md:p-10 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-8">
        <div>
          <p className="text-xs font-black uppercase text-[#FF8AA8]">{player.role}</p>
          <h2 className="mt-2 text-4xl font-black text-white md:text-6xl xl:text-7xl">{player.name}</h2>
          <p className="mt-3 max-w-2xl text-sm font-semibold leading-6 text-white/72 md:text-base">{player.bio}</p>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3 lg:mt-0">
          <MiniStat label="Rating" value={player.rating.toFixed(1)} />
          <MiniStat label="Runs" value={player.runs} />
          <MiniStat label="Wkts" value={player.wickets} />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)] xl:grid-cols-[420px_minmax(0,1fr)]">
        <PlayerStatsCard player={player} />
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Form Index", `${player.rating.toFixed(1)}/5`, TrendingUp],
            ["Season Runs", player.runs, BarChart3],
            ["Wickets", player.wickets, BarChart3],
            ["Latest", "Selection watch", Newspaper],
          ].map(([label, value, Icon]) => (
            <article key={label as string} className="rounded-2xl bg-white p-5 text-[#1A0033] shadow-xl shadow-black/20">
              <Icon className="h-5 w-5 text-[#FF2E63]" />
              <p className="mt-4 text-xs font-black uppercase text-[#8b8794]">{label as string}</p>
              <h3 className="mt-1 text-2xl font-black">{value as string}</h3>
            </article>
          ))}
          <article className="rounded-2xl bg-white p-5 text-[#1A0033] shadow-xl shadow-black/20 md:col-span-2">
            <h3 className="text-lg font-black">Analytics Panel</h3>
            <div className="mt-4 overflow-hidden rounded-xl border border-[#ece7f5] text-sm">
              {["Powerplay impact", "Death overs value", "Pressure rating"].map((label, index) => (
                <div key={label} className="grid grid-cols-2 border-b border-[#ece7f5] px-4 py-3 last:border-b-0">
                  <span className="font-semibold text-[#6d627b]">{label}</span>
                  <span className="text-right font-black text-[#FF2E63]">{["Elite", "High", "92%"][index]}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </ContentShell>
  );
}

function MiniStat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl bg-white/14 p-3 text-center ring-1 ring-white/15">
      <p className="text-lg font-black text-white md:text-2xl">{value}</p>
      <p className="mt-1 text-[10px] font-black uppercase text-white/62">{label}</p>
    </div>
  );
}
