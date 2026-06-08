import Link from "next/link";
import { MatchSummary } from "@/lib/dummy-data";
import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";

export function MatchCard({ match }: { match: MatchSummary }) {
  return (
    <Card className="overflow-hidden p-0 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_45px_rgba(255,46,99,0.14)]">
      <div className="flex h-10 items-center justify-between bg-[linear-gradient(90deg,#6A00FF_0%,#FF2E63_100%)] px-4 text-white lg:h-11">
        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase">{match.status}</span>
        <span className="max-w-[190px] truncate text-[11px] font-medium">{match.stage}</span>
      </div>
      <div className="px-4 py-4 lg:px-5 lg:py-5">
        <div className="grid grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] items-center gap-2">
          <TeamBlock logo={match.home.logo} code={match.home.code} name={match.home.name} score={match.home.score} />
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1A0033] text-xs font-black text-white shadow-lg shadow-[#1A0033]/25">VS</div>
            <p className="mt-2 text-[10px] font-bold text-[#FF2E63]">{match.startTime}</p>
          </div>
          <TeamBlock logo={match.away.logo} code={match.away.code} name={match.away.name} score={match.away.score} align="right" />
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F6F1FF] px-3 py-2">
          <p className="max-w-[230px] truncate text-[11px] font-semibold text-[#6d627b]">{match.venue}</p>
          <Link href={`/match/${match.id}`} className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#FF2E63]">
            Details <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </Card>
  );
}

function TeamBlock({ logo, code, name, score, align = "left" }: { logo: string; code: string; name: string; score?: string; align?: "left" | "right" }) {
  return (
    <div className={`min-w-0 flex flex-col ${align === "right" ? "items-end text-right" : "items-start"}`}>
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F1E8FF] text-xl shadow-inner">{logo}</div>
      <p className="mt-2 text-sm font-black text-[#1A0033]">{code}</p>
      <p className="max-w-full truncate text-[10px] font-semibold text-[#8b8794]">{name}</p>
      {score ? <p className="mt-1 text-xs font-extrabold text-[#FF2E63]">{score}</p> : null}
    </div>
  );
}
