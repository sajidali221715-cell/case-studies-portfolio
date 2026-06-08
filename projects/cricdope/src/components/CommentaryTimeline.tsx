import { CommentaryEvent } from "@/lib/dummy-data";
import { Card } from "@/components/ui/card";

export function CommentaryTimeline({ events }: { events: CommentaryEvent[] }) {
  return (
    <Card className="space-y-4">
      <div className="flex rounded-xl bg-[#1A0033] p-1 text-[11px] font-black text-white">
        <span className="flex-1 rounded-lg bg-[#FF2E63] py-2 text-center">Live</span>
        <span className="flex-1 py-2 text-center text-white/70">Highlights</span>
        <span className="flex-1 py-2 text-center text-white/70">Stats</span>
      </div>
      <div className="space-y-3">
        {events.map((event) => (
          <div key={event.time} className="rounded-xl bg-[#F6F1FF] p-3">
            <div className="flex items-center justify-between gap-4 text-xs">
              <span className="rounded-full bg-[#FF2E63] px-2.5 py-1 font-black text-white">{event.event}</span>
              <span className="font-bold text-[#8b8794]">{event.time} overs</span>
            </div>
            <p className="mt-2 text-xs font-semibold leading-5 text-[#4a405d]">{event.details}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
