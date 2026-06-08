import { ShortVideo } from "@/lib/dummy-data";
import { Card } from "@/components/ui/card";
import { Play } from "lucide-react";

export function ShortsCard({ item }: { item: ShortVideo }) {
  return (
    <Card className="group overflow-hidden p-0 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(255,46,99,0.22)]">
      <div className="relative overflow-hidden">
        <div className="aspect-[9/14] bg-[linear-gradient(160deg,#6A00FF_0%,#2B0057_48%,#FF2E63_100%)] transition duration-500 group-hover:scale-105 md:aspect-[4/5] xl:aspect-[9/13]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,0,51,0.05)_0%,rgba(26,0,51,0.82)_100%)]" />
        <div className="absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-[10px] font-black uppercase text-white">Shorts</div>
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-2 text-xs text-white shadow-xl shadow-black/20">
          <Play className="h-4 w-4" />
          {item.duration}
        </div>
      </div>
      <div className="space-y-1 p-4">
        <p className="text-[10px] font-black uppercase text-[#FF2E63]">{item.creator}</p>
        <h3 className="text-sm font-black text-[#1A0033]">{item.title}</h3>
      </div>
    </Card>
  );
}
