import { NewsStory } from "@/lib/dummy-data";
import Link from "next/link";
import { Card } from "@/components/ui/card";

export function NewsCard({ story }: { story: NewsStory }) {
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between text-[10px] font-black uppercase text-[#FF2E63]">
        <span>{story.category}</span>
        <span>{story.date}</span>
      </div>
      <h3 className="text-base font-black leading-tight text-[#1A0033]">{story.headline}</h3>
      <p className="text-xs font-semibold leading-5 text-[#6d627b]">{story.summary}</p>
      <Link href={`/news/${story.id}`} className="inline-flex items-center gap-1 text-xs font-black text-[#FF2E63]">
        Read full story
      </Link>
    </Card>
  );
}
