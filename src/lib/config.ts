// Paste your TMDB token between the quotes below.
// Get one free at https://www.themoviedb.org/settings/api
// (use the long "API Read Access Token", or the short "API Key").
const PASTE_TMDB_TOKEN_HERE = "";

export const TMDB_TOKEN: string = (import.meta.env.VITE_TMDB_TOKEN as string | undefined) || PASTE_TMDB_TOKEN_HERE;
