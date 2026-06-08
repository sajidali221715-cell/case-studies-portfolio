"use client";

import { AppHeader } from "@/components/AppHeader";
import { CommentaryTimeline } from "@/components/CommentaryTimeline";
import { ContentShell } from "@/components/ContentShell";
import { MatchCard } from "@/components/cards/MatchCard";
import { commentaryTimeline, liveMatches } from "@/lib/dummy-data";

export default function CommentaryPage() {
  return (
    <ContentShell>
      <AppHeader title="Commentary" subtitle="Ball by ball updates" />
      <div className="mb-4">
        <MatchCard match={liveMatches[0]} />
      </div>
      <CommentaryTimeline events={commentaryTimeline} />
    </ContentShell>
  );
}
