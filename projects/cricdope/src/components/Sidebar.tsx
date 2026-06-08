import Link from "next/link";
import { TrendingUp, ShieldCheck, Clock3, Sparkles } from "lucide-react";
import { Card } from "./ui/card";

const actions = [
  { title: "Analytics", subtitle: "In-depth metrics", icon: TrendingUp, href: "/predictions" },
  { title: "Safe Picks", subtitle: "Latest forecasts", icon: ShieldCheck, href: "/predictions" },
  { title: "Schedule", subtitle: "Upcoming matches", icon: Clock3, href: "/live-matches" },
  { title: "Highlights", subtitle: "Shorts & reels", icon: Sparkles, href: "/shorts" },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:block">
      <div className="space-y-6">
        <Card className="sticky top-24">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-fuchsia-300/80">Live score</p>
              <h2 className="mt-3 text-xl font-semibold text-white">Scoreboard panel</h2>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-fuchsia-500/15 text-fuchsia-200">
              📈
            </span>
          </div>
          <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-300">
            <p>India vs Australia</p>
            <p className="mt-2 text-lg font-semibold text-white">182/4 • 22.4 overs</p>
            <p className="mt-3 text-slate-400">Chasing 229 in a high-voltage contest under lights.</p>
          </div>
        </Card>

        <Card>
          <div className="mb-4">
            <p className="text-sm uppercase tracking-[0.35em] text-fuchsia-300/80">Quick actions</p>
            <h2 className="mt-3 text-xl font-semibold text-white">Fast access</h2>
          </div>
          <div className="grid gap-3">
            {actions.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href + item.title}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-200 transition hover:border-fuchsia-400/30 hover:bg-white/10"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-fuchsia-500/10 text-fuchsia-200 transition group-hover:bg-fuchsia-500/20">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="text-slate-400">{item.subtitle}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>
      </div>
    </aside>
  );
}
