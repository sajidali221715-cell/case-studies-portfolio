export type Team = {
  name: string;
  code: string;
  score?: string;
  overs?: string;
  logo: string;
};

export type MatchSummary = {
  id: string;
  stage: string;
  venue: string;
  startTime: string;
  home: Team;
  away: Team;
  status: "Live" | "Upcoming" | "Finished";
  highlight: string;
};

export type ShortVideo = {
  id: string;
  title: string;
  creator: string;
  duration: string;
  thumb: string;
};

export type NewsStory = {
  id: string;
  headline: string;
  category: string;
  summary: string;
  date: string;
};

export type Prediction = {
  id: string;
  title: string;
  confidence: string;
  value: string;
  label: string;
};

export type PremiumPlan = {
  id: string;
  name: string;
  price: string;
  features: string[];
  popular?: boolean;
};

export type PlayerProfile = {
  id: string;
  name: string;
  role: string;
  team: string;
  rating: number;
  runs: string;
  wickets: string;
  image: string;
  bio: string;
};

export type CommentaryEvent = {
  time: string;
  event: string;
  details: string;
};

export const liveMatches: MatchSummary[] = [
  {
    id: "liverpool-1",
    stage: "ICC World Series",
    venue: "Dubai International Stadium",
    startTime: "Live - 12th Over",
    home: { name: "India", code: "IND", score: "182/4", overs: "22.4", logo: "IN" },
    away: { name: "Australia", code: "AUS", score: "179/6", overs: "21.3", logo: "AU" },
    status: "Live",
    highlight: "Perfect chase in sight with Kuldeep spinning the game.",
  },
  {
    id: "liverpool-2",
    stage: "T20 Blast",
    venue: "Eden Gardens",
    startTime: "Live - 8th Over",
    home: { name: "England", code: "ENG", score: "88/2", overs: "7.1", logo: "EN" },
    away: { name: "New Zealand", code: "NZ", score: "91/4", overs: "8.0", logo: "NZ" },
    status: "Live",
    highlight: "Masterclass knock powers the chase.",
  },
];

export const upcomingMatches: MatchSummary[] = [
  {
    id: "upcoming-1",
    stage: "Champions League",
    venue: "Melbourne Cricket Ground",
    startTime: "Tomorrow, 5:00 PM",
    home: { name: "Punjab Kings", code: "PBKS", logo: "PK" },
    away: { name: "Mumbai Indians", code: "MI", logo: "MI" },
    status: "Upcoming",
    highlight: "Miller vs Bumrah battle set to ignite the tournament.",
  },
  {
    id: "upcoming-2",
    stage: "Asia Cup",
    venue: "Sharjah Stadium",
    startTime: "Tomorrow, 8:30 PM",
    home: { name: "Pakistan", code: "PAK", logo: "PA" },
    away: { name: "Sri Lanka", code: "SL", logo: "SL" },
    status: "Upcoming",
    highlight: "Spin-friendly track offers drama for the night session.",
  },
];

export const shorts: ShortVideo[] = [
  { id: "short-1", title: "Fastest century of the season", creator: "Cricdope Reels", duration: "0:32", thumb: "/thumbnails/short-1.jpg" },
  { id: "short-2", title: "Unbelievable run out!", creator: "Match Day", duration: "0:22", thumb: "/thumbnails/short-2.jpg" },
  { id: "short-3", title: "Pitch reading secrets", creator: "Analytics Lab", duration: "0:28", thumb: "/thumbnails/short-3.jpg" },
  { id: "short-4", title: "Last over thriller", creator: "Cricdope Reels", duration: "0:41", thumb: "/thumbnails/short-4.jpg" },
];

export const trendingNews: NewsStory[] = [
  {
    id: "news-1",
    headline: "Captain announces squad ahead of the final",
    category: "Team News",
    summary: "A balanced squad with two spinners and a power hitter is ready for the title clash.",
    date: "2h ago",
  },
];

export const predictions: Prediction[] = [
  { id: "pred-1", title: "India to win by 4+ wickets", confidence: "87%", value: "Safe", label: "Match Outcome" },
  { id: "pred-2", title: "Top scorer will be a top-order batter", confidence: "74%", value: "Likely", label: "Player Prop" },
  { id: "pred-3", title: "Total boundaries over 14.5", confidence: "69%", value: "Trending", label: "Match Trend" },
];

export const premiumPlans: PremiumPlan[] = [
  { id: "plan-basic", name: "Starter", price: "$6/mo", features: ["Live alerts", "Daily predictions", "Basic analytics"] },
  { id: "plan-pro", name: "Pro", price: "$14/mo", features: ["Match breakdown", "Player insights", "Ad-free experience"], popular: true },
  { id: "plan-elite", name: "Elite", price: "$28/mo", features: ["Premium reels", "Custom reports", "Priority support"] },
];

export const players: PlayerProfile[] = [
  {
    id: "player-1",
    name: "Jasprit Bumrah",
    role: "Fast Bowler",
    team: "India",
    rating: 4.9,
    runs: "18",
    wickets: "132",
    image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=800&q=80",
    bio: "A relentless strike bowler with world-class control and pace.",
  },
  {
    id: "player-2",
    name: "Aiden Markram",
    role: "Batsman",
    team: "South Africa",
    rating: 4.7,
    runs: "1,248",
    wickets: "0",
    image: "https://images.unsplash.com/photo-1549335849-3c6cd2f1e0d5?auto=format&fit=crop&w=800&q=80",
    bio: "Aggressive top-order batter with a record for pace-scoring.",
  },
];

export const commentaryTimeline: CommentaryEvent[] = [
  { time: "20.4", event: "OUT", details: "Stokes departs after a brilliant catch at backward point." },
  { time: "19.1", event: "SIX", details: "Warner clears the ropes with a flat drive over midwicket." },
  { time: "17.3", event: "WICKET", details: "Bumrah traps Agarwal LBW on a full delivery." },
];

export const newsDetail = {
  id: "news-1",
  headline: "Captain announces squad ahead of the final",
  category: "Team News",
  summary: "Coaches have finalized a balanced lineup ready to tackle the conditions.",
  content: "The final squad blends experience and explosive youth, designed to counter both spin and seam.",
  date: "2h ago",
};

export const getMatchById = (id: string) =>
  liveMatches.concat(upcomingMatches).find((match) => match.id === id);

export const getPlayerById = (id: string) =>
  players.find((player) => player.id === id);

export const getNewsById = (id: string) =>
  trendingNews.find((story) => story.id === id) || newsDetail;
