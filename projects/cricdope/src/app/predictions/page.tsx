"use client";

import { Target } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { ContentShell } from "@/components/ContentShell";
import { predictions } from "@/lib/dummy-data";

export default function PredictionsPage() {
  return (
    <ContentShell>
      <AppHeader title="Predictions" subtitle="AI picks and match edge" />
      <section className="space-y-4">
        {predictions.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-2xl bg-white shadow-xl shadow-black/20">
            <div className="flex items-center justify-between bg-[linear-gradient(90deg,#6A00FF,#FF2E63)] px-4 py-3 text-white">
              <span className="text-[10px] font-black uppercase">{item.label}</span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-black">{item.value}</span>
            </div>
            <div className="p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F6F1FF] text-[#FF2E63]">
                  <Target className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-base font-black leading-tight text-[#1A0033]">{item.title}</h2>
                  <p className="mt-1 text-xs font-semibold leading-5 text-[#6d627b]">Momentum, venue and form model confidence.</p>
                </div>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#F6F1FF]">
                <div className="h-full rounded-full bg-[linear-gradient(90deg,#FF2E63,#6A00FF)]" style={{ width: item.confidence }} />
              </div>
              <p className="mt-2 text-right text-xs font-black text-[#FF2E63]">{item.confidence}</p>
            </div>
          </article>
        ))}
      </section>
    </ContentShell>
  );
}
