import Image from "next/image";
import { PlayerProfile } from "@/lib/dummy-data";
import { Card } from "@/components/ui/card";

export function PlayerStatsCard({ player }: { player: PlayerProfile }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="bg-[linear-gradient(135deg,#6A00FF_0%,#2B0057_55%,#FF2E63_130%)] px-4 pb-5 pt-6 text-center text-white">
        <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-[#2B0057] shadow-xl shadow-black/25">
          <Image src={player.image} alt={player.name} width={96} height={96} className="h-full w-full object-cover" />
        </div>
        <h3 className="mt-3 text-xl font-black">{player.name}</h3>
        <p className="text-xs font-semibold text-white/75">{player.role} - {player.team}</p>
      </div>
      <div className="p-4">
        <div className="mb-4 grid grid-cols-3 gap-2 rounded-xl bg-[#F6F1FF] p-2 text-center">
          <div>
            <p className="text-[10px] font-bold text-[#8b8794]">Rating</p>
            <p className="text-base font-black text-[#1A0033]">{player.rating.toFixed(1)}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-[#8b8794]">Runs</p>
            <p className="text-base font-black text-[#1A0033]">{player.runs}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-[#8b8794]">Wickets</p>
            <p className="text-base font-black text-[#1A0033]">{player.wickets}</p>
          </div>
        </div>
        <div className="mb-3 flex rounded-xl bg-[#1A0033] p-1 text-[11px] font-black text-white">
          <span className="flex-1 rounded-lg bg-[#FF2E63] py-2 text-center">Stats</span>
          <span className="flex-1 py-2 text-center text-white/70">Matches</span>
          <span className="flex-1 py-2 text-center text-white/70">Form</span>
        </div>
        <div className="overflow-hidden rounded-xl border border-[#ece7f5] text-xs">
          {[
            ["Batting Avg", "42.8"],
            ["Strike Rate", "138.6"],
            ["Best", "92*"],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between border-b border-[#ece7f5] px-3 py-2 last:border-b-0">
              <span className="font-semibold text-[#8b8794]">{label}</span>
              <span className="font-black text-[#1A0033]">{value}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-[#6d627b]">{player.bio}</p>
      </div>
    </Card>
  );
}
