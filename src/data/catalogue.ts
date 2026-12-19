// Placeholder catalogue. Replace with a real backend or API in a later step.
export type Kind = "movie" | "series";

export type Title = {
  id: string;
  kind: Kind;
  title: string;
  year: number;
  genres: string[];
  /** Movies: running time. */
  length?: string;
  /** Series: number of seasons. */
  seasons?: number;
  rating: "All" | "7+" | "13+" | "16+" | "18+";
  /** How well the title fits the viewer, shown as "% match". */
  match: number;
  synopsis: string;
  /** Date the title arrived on Speedstar (YYYY-MM-DD). */
  added: string;
  /** Position in today's Top 10, if any. */
  top?: number;
  hue: number;
};

export type Match = {
  id: string;
  home: string;
  away: string;
  comp: string;
  live: boolean;
  homeScore?: number;
  awayScore?: number;
  minute?: number;
  kickoff?: string;
};

export const titles: Title[] = [
  { id: "m1", kind: "movie", title: "Nairobi Nights", year: 2025, genres: ["Thriller", "Crime"], length: "1h 48m", rating: "16+", match: 97, added: "2026-12-15", top: 1, hue: 265,
    synopsis: "A night-shift cab driver picks up a passenger with a briefcase and twelve hours to disappear. By dawn, half the city is looking for them both." },
  { id: "s1", kind: "series", title: "Kisumu Express", year: 2026, genres: ["Drama"], seasons: 3, rating: "13+", match: 95, added: "2026-12-12", top: 2, hue: 15,
    synopsis: "Three generations run the busiest bus line on the lake shore, and every route hides a family secret." },
  { id: "m2", kind: "movie", title: "Savannah Run", year: 2024, genres: ["Action", "Adventure"], length: "2h 05m", rating: "13+", match: 91, added: "2026-11-02", top: 4, hue: 25,
    synopsis: "A ranger and a poacher-turned-informant cross four hundred kilometres of open plain with a convoy on their tail." },
  { id: "s2", kind: "series", title: "The Council", year: 2025, genres: ["Crime", "Drama"], seasons: 2, rating: "16+", match: 93, added: "2026-12-10", top: 3, hue: 285,
    synopsis: "A junior clerk at City Hall finds the ledger that could bring down the county government, if it doesn't bring her down first." },
  { id: "m3", kind: "movie", title: "The Tea Estate", year: 2023, genres: ["Drama", "Romance"], length: "1h 55m", rating: "13+", match: 88, added: "2026-08-21", hue: 140,
    synopsis: "When the old estate owner dies, the pickers he left it to must decide whether to sell or fight for the hills." },
  { id: "s3", kind: "series", title: "Campus Days", year: 2026, genres: ["Comedy"], seasons: 4, rating: "13+", match: 90, added: "2026-12-17", top: 6, hue: 60,
    synopsis: "Five first-years share one hostel room, one laptop and a talent for getting into trouble the week before exams." },
  { id: "m4", kind: "movie", title: "Mama Mboga", year: 2024, genres: ["Comedy", "Family"], length: "1h 32m", rating: "All", match: 86, added: "2026-09-30", hue: 42,
    synopsis: "A market vendor accidentally becomes the most-followed food critic in the country and has to keep up the act." },
  { id: "s4", kind: "series", title: "Boda Kings", year: 2026, genres: ["Action", "Crime"], seasons: 1, rating: "16+", match: 92, added: "2026-12-18", top: 5, hue: 350,
    synopsis: "Rival motorbike crews race for the city's most dangerous delivery contracts. Only one stage gets them all home." },
  { id: "m5", kind: "movie", title: "Rift Valley", year: 2025, genres: ["Adventure", "Drama"], length: "2h 10m", rating: "13+", match: 89, added: "2026-12-05", top: 8, hue: 175,
    synopsis: "A geologist chasing a new fault line uncovers a village that has been preparing for the earthquake for a hundred years." },
  { id: "s5", kind: "series", title: "Hidden Farm", year: 2025, genres: ["Documentary"], seasons: 2, rating: "All", match: 84, added: "2026-10-14", hue: 120,
    synopsis: "Small farmers across East Africa share the clever, low-cost ideas that keep their land alive through drought." },
  { id: "m6", kind: "movie", title: "Last Matatu", year: 2022, genres: ["Mystery", "Thriller"], length: "1h 40m", rating: "16+", match: 94, added: "2026-07-11", top: 7, hue: 320,
    synopsis: "Fourteen passengers board the final matatu out of town. Thirteen arrive. Nobody remembers who is missing." },
  { id: "s6", kind: "series", title: "Night Shift", year: 2024, genres: ["Thriller", "Drama"], seasons: 3, rating: "16+", match: 90, added: "2026-06-03", hue: 245,
    synopsis: "Emergency doctors at a city hospital juggle impossible cases while one of them hides a dangerous second life." },
  { id: "m7", kind: "movie", title: "Coast Road", year: 2023, genres: ["Romance", "Drama"], length: "1h 50m", rating: "13+", match: 85, added: "2026-05-19", hue: 345,
    synopsis: "Two strangers share a car from Mombasa to Lamu and a week of detours neither of them planned." },
  { id: "m8", kind: "movie", title: "Signal Lost", year: 2025, genres: ["Sci-fi", "Thriller"], length: "2h 02m", rating: "13+", match: 96, added: "2026-12-14", top: 9, hue: 205,
    synopsis: "A remote radio telescope starts receiving messages in a dead language spoken only in the engineer's home village." },
  { id: "s7", kind: "series", title: "Lamu Tides", year: 2026, genres: ["Romance", "Drama"], seasons: 1, rating: "13+", match: 87, added: "2026-12-16", hue: 190,
    synopsis: "A chef returns to the island to run her late father's restaurant and finds the rival next door is her first love." },
  { id: "m9", kind: "movie", title: "Iron Lungs", year: 2026, genres: ["Action", "Sci-fi"], length: "1h 58m", rating: "16+", match: 92, added: "2026-12-11", hue: 10,
    synopsis: "In a smog-choked future Nairobi, a courier carries the city's last clean-air filter across rival districts." },
  { id: "s8", kind: "series", title: "The Pitch", year: 2025, genres: ["Drama", "Sports"], seasons: 2, rating: "7+", match: 91, added: "2026-11-20", top: 10, hue: 100,
    synopsis: "A lower-league football club with no money and no stadium gets one season to win promotion or fold." },
  { id: "m10", kind: "movie", title: "Uncle Juma's Wedding", year: 2024, genres: ["Comedy", "Family"], length: "1h 44m", rating: "All", match: 83, added: "2026-04-08", hue: 30,
    synopsis: "Everything that can go wrong at a three-day wedding does, and Uncle Juma insists on giving a speech at each disaster." },
  { id: "s9", kind: "series", title: "Cold Case: Naivasha", year: 2026, genres: ["Crime", "Mystery"], seasons: 1, rating: "16+", match: 94, added: "2026-12-19", hue: 225,
    synopsis: "A podcaster reopens a 20-year-old disappearance and each episode she records changes what the town remembers." },
  { id: "m11", kind: "movie", title: "Wild Mara", year: 2023, genres: ["Documentary"], length: "1h 26m", rating: "All", match: 82, added: "2026-03-01", hue: 70,
    synopsis: "One year, one river crossing and the animals who make it, filmed over 300 days in the Maasai Mara." },
  { id: "s10", kind: "series", title: "Sauti", year: 2025, genres: ["Drama", "Music"], seasons: 2, rating: "13+", match: 89, added: "2026-09-12", hue: 300,
    synopsis: "A street singer from Kibera gets a record deal and learns that fame costs more than the contract says." },
  { id: "m12", kind: "movie", title: "Altitude", year: 2026, genres: ["Adventure", "Thriller"], length: "1h 52m", rating: "13+", match: 90, added: "2026-12-08", hue: 215,
    synopsis: "A climbing guide and her clients are stranded below Kilimanjaro's summit when the weather turns and the radio dies." },
];

export const movies = titles.filter((t) => t.kind === "movie");
export const series = titles.filter((t) => t.kind === "series");

/** Short line under a title, e.g. "2025 · 1h 48m" or "2026 · 3 seasons". */
export const lengthLabel = (t: Title) =>
  t.kind === "movie" ? t.length ?? "" : `${t.seasons} ${t.seasons === 1 ? "season" : "seasons"}`;

/** Titles added in the last 30 days of the newest addition, newest first. */
export const newArrivals = (() => {
  const sorted = [...titles].sort((a, b) => b.added.localeCompare(a.added));
  const newest = new Date(sorted[0].added).getTime();
  return sorted.filter((t) => newest - new Date(t.added).getTime() <= 30 * 86400000);
})();

export const isNew = (t: Title) => newArrivals.some((n) => n.id === t.id);

export const topTen = titles.filter((t) => t.top).sort((a, b) => (a.top ?? 0) - (b.top ?? 0));

/** Recommendations, ranked by how well each title matches the viewer. */
export const recommended = [...titles].sort((a, b) => b.match - a.match).slice(0, 10);

export const byGenre = (...genres: string[]) => titles.filter((t) => t.genres.some((g) => genres.includes(g)));

/** Titles that share a genre with the given one, best match first. */
export const moreLike = (t: Title) =>
  titles
    .filter((o) => o.id !== t.id && o.genres.some((g) => t.genres.includes(g)))
    .sort((a, b) => b.match - a.match)
    .slice(0, 6);

export const findTitle = (id: string | null) => titles.find((t) => t.id === id);

/** Titles that take turns in the Home banner. */
export const featured = ["m1", "s4", "s9"].map((id) => findTitle(id)!);

export const matches: Match[] = [
  { id: "f1", home: "Arsenal", away: "Liverpool", comp: "Premier League", live: true, homeScore: 2, awayScore: 1, minute: 67 },
  { id: "f2", home: "Real Madrid", away: "Barcelona", comp: "La Liga", live: true, homeScore: 1, awayScore: 1, minute: 34 },
  { id: "f3", home: "Gor Mahia", away: "AFC Leopards", comp: "FKF Premier League", live: true, homeScore: 0, awayScore: 0, minute: 12 },
  { id: "f7", home: "Inter", away: "Milan", comp: "Serie A", live: true, homeScore: 2, awayScore: 0, minute: 78 },
  { id: "f4", home: "Bayern", away: "Dortmund", comp: "Bundesliga", live: false, kickoff: "Today 20:30" },
  { id: "f5", home: "Man City", away: "Chelsea", comp: "Premier League", live: false, kickoff: "Sat 17:00" },
  { id: "f6", home: "Kenya", away: "Uganda", comp: "Friendly", live: false, kickoff: "Sun 16:00" },
  { id: "f8", home: "Tusker", away: "Kakamega Homeboyz", comp: "FKF Premier League", live: false, kickoff: "Sun 15:00" },
];
