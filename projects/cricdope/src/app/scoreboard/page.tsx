"use client";

import { AppHeader } from "@/components/AppHeader";
import { ContentShell } from "@/components/ContentShell";
import { MatchCard } from "@/components/cards/MatchCard";
import { liveMatches } from "@/lib/dummy-data";

const batters = [
  ["R Sharma", "68", "42", "8", "2"],
  ["V Kohli", "44", "31", "4", "1"],
  ["S Iyer", "22", "16", "2", "1"],
];

const bowlers = [
  ["M Starc", "4.0", "32", "1"],
  ["P Cummins", "4.0", "28", "2"],
  ["A Zampa", "3.4", "35", "1"],
];

export default function ScoreboardPage() {
  return (
    <ContentShell>
      <AppHeader title="Scoreboard" subtitle="Full match scorecard" />
      <div className="mb-4">
        <MatchCard match={liveMatches[0]} />
      </div>
      <ScoreTable title="Batting" headers={["Player", "R", "B", "4s", "6s"]} rows={batters} />
      <div className="h-4" />
      <ScoreTable title="Bowling" headers={["Bowler", "O", "R", "W"]} rows={bowlers} />
    </ContentShell>
  );
}

function ScoreTable({ title, headers, rows }: { title: string; headers: string[]; rows: string[][] }) {
  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-xl shadow-black/20">
      <div className="bg-[linear-gradient(90deg,#6A00FF,#FF2E63)] px-4 py-3 text-sm font-black text-white">{title}</div>
      <div className="grid gap-0 text-xs">
        <div className="grid grid-cols-5 bg-[#F6F1FF] px-3 py-2 font-black text-[#8b8794]" style={{ gridTemplateColumns: headers.length === 4 ? "1.8fr 1fr 1fr 1fr" : "1.8fr 1fr 1fr 1fr 1fr" }}>
          {headers.map((header) => <span key={header}>{header}</span>)}
        </div>
        {rows.map((row) => (
          <div key={row[0]} className="grid border-t border-[#ece7f5] px-3 py-3 font-bold text-[#1A0033]" style={{ gridTemplateColumns: headers.length === 4 ? "1.8fr 1fr 1fr 1fr" : "1.8fr 1fr 1fr 1fr 1fr" }}>
            {row.map((cell) => <span key={cell}>{cell}</span>)}
          </div>
        ))}
      </div>
    </section>
  );
}
