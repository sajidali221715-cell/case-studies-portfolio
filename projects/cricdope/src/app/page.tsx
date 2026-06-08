"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ChevronDown,
  Crown,
  Menu,
  Radio,
  Search,
  SlidersHorizontal,
  Timer,
  TrendingUp,
} from "lucide-react";
import { CommentaryTimeline } from "@/components/CommentaryTimeline";
import { ContentShell } from "@/components/ContentShell";
import { commentaryTimeline, liveMatches, players, predictions } from "@/lib/dummy-data";

const feedMatches = [
  {
    id: "live-ban-pak",
    strip: "Today, 04:00 AM",
    badge: "Live",
    badgeTone: "red",
    title: "India Women tour of South Africa T20 Series...",
    subtitle: "1st T20I Match",
    leftCode: "BAN",
    leftScore: "119-1",
    leftSub: "17.4 Over",
    leftTone: "bangladesh",
    rightCode: "PAK",
    rightScore: "Yet to bat",
    rightSub: "",
    rightTone: "pakistan",
    footerLeft: "Pakistan opt to bowl",
    footerRight: "",
  },
  {
    id: "upcoming-nz-sa",
    strip: "Upcoming - Today, 05:00 PM",
    badge: "3h : 17m : 05s",
    badgeTone: "orange",
    title: "India Women tour of South Africa T20 Series...",
    subtitle: "1st T20I Match",
    leftCode: "NZ-W",
    leftScore: "",
    leftSub: "",
    leftTone: "newzealand",
    rightCode: "SA-W",
    rightScore: "",
    rightSub: "",
    rightTone: "southafrica",
    footerLeft: "Tauranga, New Zealand",
    footerRight: "4th T20 - 7:15 AM",
  },
  {
    id: "future-ban-pak",
    strip: "Saturday, 28 March - 05:00 PM",
    badge: "",
    badgeTone: "green",
    title: "India Women tour of South Africa T20 Series...",
    subtitle: "1st T20I Match",
    leftCode: "BAN",
    leftScore: "",
    leftSub: "",
    leftTone: "bangladesh",
    rightCode: "PAK",
    rightScore: "",
    rightSub: "",
    rightTone: "pakistan",
    footerLeft: "Dhaka, Bangladesh",
    footerRight: "Group stage",
  },
] as const;

export default function Home() {
  return (
    <ContentShell className="px-0 pt-0 md:px-6 md:pt-8 lg:px-8 xl:pt-10">
      <div className="overflow-hidden bg-[#EDEDED] text-[#11121A] shadow-2xl shadow-black/25 md:rounded-[30px]">
        <MobileMockHeader />

        <div className="relative px-4 py-4 md:px-6 md:py-6 lg:px-8 lg:py-8">
          <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_20%_20%,#6A00FF_0,transparent_26%),radial-gradient(circle_at_80%_30%,#FF2E63_0,transparent_24%),repeating-linear-gradient(135deg,#1A0033_0_1px,transparent_1px_16px)]" />

          <div className="relative grid gap-6 xl:grid-cols-[300px_minmax(0,1fr)_300px] 2xl:grid-cols-[320px_minmax(0,1fr)_320px]">
            <aside className="hidden space-y-5 xl:block xl:sticky xl:top-28 xl:self-start">
              <SearchBox />
              <SidePanel title="Live Matches" href="/live-matches">
                <div className="space-y-4">
                  {liveMatches.map((match) => (
                    <CompactMatch key={match.id} title={match.stage} detail={`${match.home.code} ${match.home.score} vs ${match.away.code} ${match.away.score}`} />
                  ))}
                </div>
              </SidePanel>
              <SidePanel title="Commentary">
                <CommentaryTimeline events={commentaryTimeline.slice(0, 2)} />
              </SidePanel>
            </aside>

            <main className="min-w-0">
              <motion.section
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="mx-auto max-w-[760px] overflow-hidden rounded-[28px] bg-[#F8F8F6] shadow-2xl shadow-black/15 ring-1 ring-black/5 xl:max-w-none"
              >
                <AppHero />

                <div className="space-y-5 px-3 py-5 sm:px-5 md:px-6 lg:px-7">
                  <div className="flex items-center justify-between gap-4">
                    <h1 className="text-lg font-black text-[#11121A] md:text-2xl">All Matches Showing</h1>
                    <button className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-black text-[#333] shadow-sm">
                      <SlidersHorizontal className="h-4 w-4" />
                      T20
                      <ChevronDown className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                    {feedMatches.map((match) => (
                      <CricdopeFeedCard key={match.id} match={match} />
                    ))}
                  </div>
                </div>
              </motion.section>
            </main>

            <aside className="space-y-5 xl:sticky xl:top-28 xl:self-start">
              <SidePanel title="Today Prediction" href="/predictions">
                <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-1">
                  {predictions.map((item) => (
                    <Link key={item.id} href="/predictions" className="rounded-2xl bg-white p-4 shadow-lg shadow-black/10 ring-1 ring-black/5">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-black uppercase text-[#FF2E63]">{item.label}</p>
                        <span className="rounded-full bg-[#F6F1FF] px-3 py-1 text-[11px] font-black text-[#6A00FF]">{item.confidence}</span>
                      </div>
                      <h3 className="mt-2 text-sm font-black text-[#1A0033]">{item.title}</h3>
                    </Link>
                  ))}
                </div>
              </SidePanel>

              <section className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-2">
                <QuickStat label="Live" value="2" icon={<Radio className="h-4 w-4" />} />
                <QuickStat label="Win Edge" value="87%" icon={<TrendingUp className="h-4 w-4" />} />
                <QuickStat label="Upcoming" value="8" icon={<Timer className="h-4 w-4" />} />
                <QuickStat label="Players" value="16" icon={<Activity className="h-4 w-4" />} />
              </section>

              <SidePanel title="Trending Players">
                <div className="space-y-3">
                  {players.map((player) => (
                    <Link key={player.id} href={`/player/${player.id}`} className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-lg shadow-black/10 ring-1 ring-black/5">
                      <span>
                        <span className="block text-sm font-black text-[#11121A]">{player.name}</span>
                        <span className="text-xs font-semibold text-[#6d627b]">{player.role}</span>
                      </span>
                      <span className="rounded-full bg-[#FF2E63] px-3 py-1 text-xs font-black text-white">{player.rating}</span>
                    </Link>
                  ))}
                </div>
              </SidePanel>
            </aside>
          </div>
        </div>
      </div>
    </ContentShell>
  );
}

function MobileMockHeader() {
  return (
    <div className="flex h-[72px] items-center justify-between bg-[#272727] px-5 text-white md:hidden">
      <button className="flex h-11 w-11 items-center justify-center" aria-label="Open menu">
        <Menu className="h-7 w-7" />
      </button>
      <p className="text-xl font-medium">Cripdope</p>
      <span className="h-11 w-11" />
    </div>
  );
}

function AppHero() {
  return (
    <section className="overflow-hidden rounded-b-[28px] bg-[linear-gradient(145deg,#250049_0%,#3D0079_54%,#D20C55_125%)] px-4 pb-5 pt-4 text-white md:px-6 md:pt-6">
      <div className="mb-7 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#FF2E63] text-xl font-black">CD</div>
          <div>
            <p className="text-2xl font-black leading-none">Cricdope</p>
            <p className="text-[10px] font-semibold text-white/72">Cricket Analysis</p>
          </div>
        </div>
        <Link href="/premium" className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#FF4D4D,#FF2E63)] px-4 py-3 text-xs font-black shadow-lg shadow-black/20 md:px-5 md:text-sm">
          <Crown className="h-4 w-4 fill-white/25" />
          Premium
        </Link>
      </div>

      <div className="grid grid-cols-3 rounded-lg bg-white p-1 text-sm font-black text-[#11121A] shadow-xl shadow-black/15 md:text-base">
        <span className="rounded-md bg-[#EF3738] py-3 text-center text-white">Today</span>
        <span className="py-3 text-center">Upcoming</span>
        <span className="py-3 text-center">Complete</span>
      </div>
    </section>
  );
}

function CricdopeFeedCard({ match }: { match: (typeof feedMatches)[number] }) {
  return (
    <Link href="/match/liverpool-1" className="block overflow-hidden rounded-xl bg-white shadow-lg shadow-black/14 ring-1 ring-black/10 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="grid grid-cols-[minmax(0,1fr)_132px] bg-[#2B0057] text-white">
        <div className="px-4 py-3 text-sm font-black">{match.strip}</div>
        <div className={`relative px-4 py-3 text-right text-sm font-black ${match.badgeTone === "orange" ? "bg-[#F5821F]" : match.badgeTone === "green" ? "bg-[#6DAA42]" : "bg-[#F20519]"}`}>
          <span className="absolute -left-6 top-0 h-full w-8 skew-x-[32deg] bg-white" />
          <span className="relative">{match.badge || " "}</span>
        </div>
      </div>

      <div className="p-4">
        <h2 className="truncate text-base font-black text-[#11121A] md:text-lg">{match.title}</h2>
        <p className="mt-1 text-sm font-semibold text-[#4E4E56]">{match.subtitle}</p>

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_58px_minmax(0,1fr)] items-center border-y border-[#ECECEC] py-4">
          <TeamBadge code={match.leftCode} score={match.leftScore} sub={match.leftSub} tone={match.leftTone} />
          <div className="text-center text-2xl font-black text-[#153354]">Vs</div>
          <TeamBadge code={match.rightCode} score={match.rightScore} sub={match.rightSub} align="right" tone={match.rightTone} />
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 text-sm font-black text-[#C13A4F]">
          <span className="truncate">{match.footerLeft}</span>
          {match.footerRight ? <span className="shrink-0">{match.footerRight}</span> : <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C9342D] text-[10px] text-white">C</span>}
        </div>
      </div>
    </Link>
  );
}

function TeamBadge({
  code,
  score,
  sub,
  align = "left",
  tone,
}: {
  code: string;
  score: string;
  sub: string;
  align?: "left" | "right";
  tone: "bangladesh" | "pakistan" | "newzealand" | "southafrica";
}) {
  const flagClass = {
    bangladesh: "bg-[#F4203F] ring-[10px] ring-[#009B6B]",
    pakistan: "bg-[#068A4B]",
    newzealand: "bg-[#183B8D]",
    southafrica: "bg-[linear-gradient(135deg,#008B4B_0_45%,#FFD23F_45%_55%,#D70A2F_55%_100%)]",
  }[tone];

  return (
    <div className={`flex min-w-0 flex-col ${align === "right" ? "items-end text-right" : "items-start"}`}>
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F8F7] shadow-inner ring-1 ring-black/10">
        <span className={`h-8 w-8 rounded-full ${flagClass}`} />
      </div>
      <p className="mt-3 text-base font-black">{code}</p>
      {score ? <p className="mt-1 text-sm font-black">{score}</p> : null}
      {sub ? <p className="text-xs font-semibold text-[#B0B0B0]">{sub}</p> : null}
    </div>
  );
}

function SearchBox() {
  return (
    <div className="flex h-12 items-center gap-3 rounded-2xl bg-white px-4 text-[#7D7D85] shadow-lg shadow-black/10 ring-1 ring-black/5">
      <Search className="h-4 w-4" />
      <span className="text-xs font-bold">Search matches, players, teams</span>
    </div>
  );
}

function SidePanel({ title, href, children }: { title: string; href?: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-3 flex items-end justify-between gap-4">
        <h2 className="text-lg font-black text-[#11121A]">{title}</h2>
        {href ? (
          <Link href={href} className="text-xs font-black text-[#FF2E63]">
            See all
          </Link>
        ) : null}
      </div>
      {children}
    </section>
  );
}

function CompactMatch({ title, detail }: { title: string; detail: string }) {
  return (
    <Link href="/match/liverpool-1" className="block rounded-2xl bg-white p-4 shadow-lg shadow-black/10 ring-1 ring-black/5">
      <p className="text-[10px] font-black uppercase text-[#FF2E63]">Live</p>
      <h3 className="mt-1 text-sm font-black text-[#11121A]">{title}</h3>
      <p className="mt-2 text-xs font-semibold text-[#6d627b]">{detail}</p>
    </Link>
  );
}

function QuickStat({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-4 text-[#1A0033] shadow-lg shadow-black/10 ring-1 ring-black/5">
      <div className="text-[#FF2E63]">{icon}</div>
      <p className="mt-3 text-xl font-black">{value}</p>
      <p className="text-[10px] font-black uppercase text-[#8b8794]">{label}</p>
    </div>
  );
}
