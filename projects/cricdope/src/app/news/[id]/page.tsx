import { notFound } from "next/navigation";
import { SectionTitle } from "@/components/ui/section-title";
import { ContentShell } from "@/components/ContentShell";
import { getNewsById } from "@/lib/dummy-data";

interface NewsPageProps {
  params: Promise<{ id: string }>;
}

export default async function NewsDetailPage({ params }: NewsPageProps) {
  const { id } = await params;
  const story = getNewsById(id);
  if (!story) {
    notFound();
  }

  return (
    <ContentShell>
      <section className="space-y-6">
        <SectionTitle title="News details" subtitle={story.headline} />
        <div className="rounded-[2rem] border border-black/5 bg-white p-8 text-[#11121A] shadow-2xl shadow-black/15">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.35em] text-[#FF2E63]">{story.category}</p>
              <p className="mt-2 text-xs font-black uppercase tracking-[0.35em] text-[#8b8794]">{story.date}</p>
            </div>
          </div>
          <h1 className="mt-6 text-4xl font-black text-[#11121A]">{story.headline}</h1>
          <p className="mt-4 max-w-3xl text-base font-semibold leading-7 text-[#6d627b]">{story.summary}</p>
          <div className="mt-8 rounded-[2rem] bg-[#F6F1FF] p-6 text-[#11121A]">
            <p className="font-black">Insight</p>
            <p className="mt-3 text-sm font-semibold leading-7 text-[#6d627b]">{story.id === "news-1" ? "The squad selection reflects a strong balance of batting depth and pace bowling options, making the contest one of the most strategic lineups of the tournament." : "Injury updates and pitch trends are critical factors shaping this match as both teams look to exploit the conditions early."}</p>
          </div>
        </div>
      </section>
    </ContentShell>
  );
}
