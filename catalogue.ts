// Placeholder catalogue. Replace with a real backend or API in a later step.
export type Movie = { id: string; title: string; year: number; genre: string; length: string; hue: number };
export type Series = { id: string; title: string; seasons: number; genre: string; hue: number };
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

export const movies: Movie[] = [
  { id: "m1", title: "Nairobi Nights", year: 2025, genre: "Thriller", length: "1h 48m", hue: 265 },
  { id: "m2", title: "Savannah Run", year: 2024, genre: "Action", length: "2h 05m", hue: 25 },
  { id: "m3", title: "The Tea Estate", year: 2023, genre: "Drama", length: "1h 55m", hue: 140 },
  { id: "m4", title: "Mama Mboga", year: 2024, genre: "Comedy", length: "1h 32m", hue: 42 },
  { id: "m5", title: "Rift Valley", year: 2025, genre: "Adventure", length: "2h 10m", hue: 175 },
  { id: "m6", title: "Last Matatu", year: 2022, genre: "Mystery", length: "1h 40m", hue: 320 },
  { id: "m7", title: "Coast Road", year: 2023, genre: "Romance", length: "1h 50m", hue: 345 },
  { id: "m8", title: "Signal Lost", year: 2025, genre: "Sci-fi", length: "2h 02m", hue: 205 },
];

export const series: Series[] = [
  { id: "s1", title: "Kisumu Express", seasons: 3, genre: "Drama", hue: 15 },
  { id: "s2", title: "The Council", seasons: 2, genre: "Crime", hue: 285 },
  { id: "s3", title: "Campus Days", seasons: 4, genre: "Comedy", hue: 60 },
  { id: "s4", title: "Boda Kings", seasons: 1, genre: "Action", hue: 350 },
  { id: "s5", title: "Hidden Farm", seasons: 2, genre: "Documentary", hue: 120 },
  { id: "s6", title: "Night Shift", seasons: 3, genre: "Thriller", hue: 245 },
];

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
