import { MatchSummary } from "@/lib/dummy-data";
import { MatchCard } from "./MatchCard";

export function LiveScoreCard({ match }: { match: MatchSummary }) {
  return <MatchCard match={match} />;
}
