// Paste your TMDB token between the quotes below.
// Get one free at https://www.themoviedb.org/settings/api
// (use the long "API Read Access Token", or the short "API Key").
const PASTE_TMDB_TOKEN_HERE = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxYjQxNmFmNTExMDJlNjlkMThjNDBhNmQ1MjMxYWI1MyIsIm5iZiI6MTc5NzgwMjY1OS43NDg5OTk4LCJzdWIiOiI2YjI4NGFhM2RhOWQ5NmE5Zjg3NDMyMGYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.35Z_7bjvXwT-CbcMSdAoTBwTawoqxgMzykbt1cNcXxo";

export const TMDB_TOKEN: string = (import.meta.env.VITE_TMDB_TOKEN as string | undefined) || PASTE_TMDB_TOKEN_HERE;

// How often (in seconds) the Home page and title pages quietly refresh their data while someone is looking at them.
// TMDB data changes over hours, so 300 (5 minutes) is plenty. Values below 15 are treated as 15 to protect your
// TMDB key and your visitors' mobile data. Refreshing pauses while the tab is hidden.
export const REFRESH_SECONDS = 300;
