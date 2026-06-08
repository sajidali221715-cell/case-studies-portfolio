import { notFound } from "next/navigation";
import Link from "next/link";
import { BarChart3, ChevronLeft, Gauge, Target } from "lucide-react";
import { CommentaryTimeline } from "@/components/CommentaryTimeline";
import { ContentShell } from "@/components/ContentShell";
import { MatchCard } from "@/components/cards/MatchCard";
import { commentaryTimeline, getMatchById } from "@/lib/dummy-data";

interface MatchPageProps {
  params: Promise<{ id: string }>;
}

export default async function MatchPage({ params }: MatchPageProps) {
  const { id } = await params;
  const match = getMatchById(id);
  if (!match) {
    notFound();
  }

  return (
    <ContentShell>
      <div className="mb-5 flex items-center gap-3 md:mb-7">
        <Link href="/live-matches" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2B0057] shadow-lg shadow-black/10 ring-1 ring-black/5">
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-xl font-black text-[#11121A] md:text-3xl">Match Details</h1>
          <p className="text-xs font-semibold text-[#6d627b] md:text-sm">{match.venue}</p>
        </div>
      </div>

      <div className="mb-5 flex rounded-2xl bg-white p-1 text-xs font-black text-[#2B0057] shadow-lg shadow-black/10 ring-1 ring-black/5 lg:sticky lg:top-24 lg:z-20 lg:max-w-xl lg:backdrop-blur-xl">
        <span className="flex-1 rounded-xl bg-[#FF2E63] py-3 text-center text-white">Summary</span>
        <Link href="/commentary" className="flex-1 py-3 text-center text-[#6d627b]">Commentary</Link>
        <Link href="/scoreboard" className="flex-1 py-3 text-center text-[#6d627b]">Scoreboard</Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px] 2xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-6">
          <MatchCard match={match} />

          <section className="rounded-2xl bg-white p-4 shadow-xl shadow-black/20 md:p-5">
            <h2 className="text-base font-black text-[#1A0033] md:text-lg">Match Info</h2>
            <p className="mt-2 text-xs font-semibold leading-5 text-[#6d627b] md:text-sm">{match.highlight}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              <Info label="Status" value={match.status} />
              <Info label="Start" value={match.startTime} />
              <Info label={match.home.code} value={match.home.overs ?? "TBD"} />
              <Info label={match.away.code} value={match.away.overs ?? "TBD"} />
            </div>
          </section>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
            <CommentaryTimeline events={commentaryTimeline} />
            <section className="rounded-2xl bg-white p-4 text-[#1A0033] shadow-xl shadow-black/20">
              <h2 className="text-lg font-black">Stats Panel</h2>
              <div className="mt-4 space-y-3">
                <Info label="Run Rate" value="8.12" />
                <Info label="Required" value="7.44" />
                <Info label="Win Edge" value="IND 58%" />
              </div>
              <div className="mt-4 overflow-hidden rounded-xl border border-[#ece7f5]">
                {["Powerplay", "Middle overs", "Death overs"].map((phase, index) => (
                  <div key={phase} className="grid grid-cols-2 border-b border-[#ece7f5] px-3 py-3 text-sm last:border-b-0">
                    <span className="font-semibold text-[#6d627b]">{phase}</span>
                    <span className="text-right font-black text-[#FF2E63]">{["42/1", "76/2", "Projected 182"][index]}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <aside className="space-y-4 xl:sticky xl:top-28 xl:self-start">
          <section className="rounded-2xl bg-white p-4 text-[#1A0033] shadow-xl shadow-black/20">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-[#FF2E63]" />
              <h2 className="text-lg font-black">Prediction Sidebar</h2>
            </div>
            <p className="mt-3 text-sm font-semibold leading-6 text-[#6d627b]">Momentum favors the chasing side with wickets in hand and dew expected late.</p>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#F6F1FF]">
              <div className="h-full w-[58%] rounded-full bg-[linear-gradient(90deg,#FF2E63,#6A00FF)]" />
            </div>
          </section>
          <section className="grid grid-cols-2 gap-3">
            {[
              ["Pace Edge", "High", Gauge],
              ["Form", "IND", BarChart3],
            ].map(([label, value, Icon]) => (
              <div key={label as string} className="rounded-2xl bg-white p-4 text-[#1A0033] shadow-xl shadow-black/20">
                <Icon className="h-5 w-5 text-[#FF2E63]" />
                <p className="mt-3 text-[10px] font-black uppercase text-[#8b8794]">{label as string}</p>
                <p className="text-xl font-black">{value as string}</p>
              </div>
            ))}
          </section>
        </aside>
      </div>
    </ContentShell>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#F6F1FF] p-3">
      <p className="text-[10px] font-black uppercase text-[#8b8794]">{label}</p>
      <p className="mt-1 text-sm font-black text-[#1A0033]">{value}</p>
    </div>
  );
}
