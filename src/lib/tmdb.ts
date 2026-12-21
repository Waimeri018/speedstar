import { TMDB_TOKEN } from "./config";

export type MediaKind = "movie" | "tv";
export type Sort = "popular" | "top" | "new";

const API = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p";
const MAX_PAGES = 500; // TMDB never serves more than 500 pages per query.

export const hasToken = TMDB_TOKEN.trim().length > 0;

export class TmdbError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/** A friendly, human sentence for any error thrown while talking to TMDB. */
export const describeError = (e: unknown): string => {
  if (e instanceof TmdbError) {
    if (e.message === "no-token") return "Add your TMDB token in src/lib/config.ts to load titles.";
    if (e.status === 401) return "TMDB rejected the token. Check it in src/lib/config.ts.";
    if (e.status === 404) return "That title could not be found.";
    if (e.status === 429) return "Too many requests. Wait a few seconds and try again.";
    return `TMDB had a problem (error ${e.status}). Please try again.`;
  }
  return "Could not load data. Check your internet connection and try again.";
};

export const img = (path: string, size: "w185" | "w342" | "w500" | "w780" | "w1280") => `${IMG}/${size}${path}`;

// ---------- Types used by the pages ----------

export type Summary = {
  id: number;
  kind: MediaKind;
  title: string;
  year: string;
  overview: string;
  poster: string | null;
  backdrop: string | null;
  rating: number; // 0 to 10, average of TMDB user votes
  votes: number;
  genreIds: number[];
};

export type Page = { items: Summary[]; page: number; totalPages: number; totalResults: number };
export type Named = { id: number; name: string };
export type Provider = { id: number; name: string; logo: string | null };
export type Availability = { link: string; free: Provider[]; ads: Provider[]; stream: Provider[]; rent: Provider[]; buy: Provider[] };
export type CastMember = { id: number; name: string; character: string; photo: string | null };

export type TitleDetails = Summary & {
  tagline: string;
  length: string;
  status: string;
  genres: Named[];
  countries: string[];
  language: string;
  cast: CastMember[];
  trailerKey: string | null;
  recommendations: Summary[];
  availability: Record<string, Availability>;
};

// ---------- Raw TMDB shapes (only the fields we use) ----------

type RawItem = {
  id: number;
  media_type?: string;
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  vote_average?: number;
  vote_count?: number;
  genre_ids?: number[];
};
type RawPage = { page?: number; results?: RawItem[]; total_pages?: number; total_results?: number };
type RawProvider = { provider_id: number; provider_name: string; logo_path?: string | null };
type RawDetails = RawItem & {
  tagline?: string;
  runtime?: number;
  number_of_seasons?: number;
  number_of_episodes?: number;
  status?: string;
  genres?: Named[];
  original_language?: string;
  origin_country?: string[];
  production_countries?: { iso_3166_1: string }[];
  videos?: { results?: { key: string; site: string; type: string; official?: boolean }[] };
  credits?: { cast?: { id: number; name: string; character?: string; profile_path?: string | null }[] };
  recommendations?: RawPage;
  "watch/providers"?: {
    results?: Record<string, { link?: string; free?: RawProvider[]; ads?: RawProvider[]; flatrate?: RawProvider[]; rent?: RawProvider[]; buy?: RawProvider[] }>;
  };
};

// ---------- Mapping ----------

const toSummary = (r: RawItem, fallback: MediaKind): Summary => ({
  id: r.id,
  kind: r.media_type === "movie" || r.media_type === "tv" ? r.media_type : fallback,
  title: r.title || r.name || "Untitled",
  year: (r.release_date || r.first_air_date || "").slice(0, 4),
  overview: r.overview || "",
  poster: r.poster_path || null,
  backdrop: r.backdrop_path || null,
  rating: r.vote_average || 0,
  votes: r.vote_count || 0,
  genreIds: r.genre_ids || [],
});

const toPage = (r: RawPage, fallback: MediaKind = "movie"): Page => ({
  items: (r.results || [])
    .filter((x) => !x.media_type || x.media_type === "movie" || x.media_type === "tv")
    .map((x) => toSummary(x, fallback)),
  page: r.page || 1,
  totalPages: Math.min(r.total_pages || 1, MAX_PAGES),
  totalResults: r.total_results || 0,
});

const toProviders = (list?: RawProvider[]): Provider[] =>
  (list || []).map((p) => ({ id: p.provider_id, name: p.provider_name, logo: p.logo_path || null }));

const fmtRuntime = (min?: number) => (min ? `${Math.floor(min / 60) ? `${Math.floor(min / 60)}h ` : ""}${min % 60}m` : "");

// ---------- Requests ----------

type Params = Record<string, string | number | undefined>;

async function get<T>(path: string, params: Params = {}, signal?: AbortSignal): Promise<T> {
  if (!hasToken) throw new TmdbError(0, "no-token");
  const token = TMDB_TOKEN.trim();
  const url = new URL(API + path);
  url.searchParams.set("language", "en-US");
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== "") url.searchParams.set(k, String(v));
  if (params.language === "any") url.searchParams.delete("language"); // ask for every language
  const headers: Record<string, string> = { accept: "application/json" };
  // The long "Read Access Token" goes in a header; the short v3 key goes in the URL.
  if (token.length > 60) headers.Authorization = `Bearer ${token}`;
  else url.searchParams.set("api_key", token);
  const res = await fetch(url, { headers, signal });
  if (!res.ok) throw new TmdbError(res.status, `TMDB responded ${res.status}`);
  return (await res.json()) as T;
}

const cache = new Map<string, Promise<unknown>>();
function cached<T>(key: string, make: () => Promise<T>): Promise<T> {
  let p = cache.get(key) as Promise<T> | undefined;
  if (!p) {
    p = make().catch((e) => {
      cache.delete(key);
      throw e;
    });
    cache.set(key, p);
  }
  return p;
}

export const trendingAll = (signal?: AbortSignal) =>
  get<RawPage>("/trending/all/day", {}, signal).then((r) => toPage(r).items);

/** What people are watching right now ("day") or this week. */
export const trending = (kind: MediaKind, signal?: AbortSignal, span: "day" | "week" = "day") =>
  get<RawPage>(`/trending/${kind}/${span}`, {}, signal).then((r) => toPage(r, kind).items);

export type ListPath = "movie/now_playing" | "movie/upcoming" | "movie/popular" | "tv/airing_today" | "tv/on_the_air" | "tv/popular";

/** TMDB's own always-fresh lists, such as "now in cinemas" and "airing today". */
export const listing = (path: ListPath, region?: string, signal?: AbortSignal) => {
  const kind: MediaKind = path.startsWith("tv") ? "tv" : "movie";
  return get<RawPage>(`/${path}`, { region: kind === "movie" ? region : undefined }, signal).then((r) => toPage(r, kind).items);
};

export type DiscoverOptions = {
  page?: number;
  genre?: string;
  country?: string;
  sort?: Sort;
  freeIn?: string;
  year?: string;
  language?: string;
  minRating?: string;
  company?: string;
};

/** Browse everything TMDB knows about, filtered by genre, country of origin and sort order. */
export function discover(kind: MediaKind, o: DiscoverOptions = {}, signal?: AbortSignal): Promise<Page> {
  const dateField = kind === "movie" ? "primary_release_date" : "first_air_date";
  const params: Params = {
    page: o.page || 1,
    with_genres: o.genre,
    with_origin_country: o.country,
    include_adult: "false",
  };
  // Only titles that can be watched at no cost (free, or free with ads) in the chosen country.
  if (o.freeIn) {
    params.watch_region = o.freeIn;
    params.with_watch_monetization_types = "free|ads";
  }
  if (o.year) params[kind === "movie" ? "primary_release_year" : "first_air_date_year"] = o.year;
  if (o.language) params.with_original_language = o.language;
  if (o.company) params.with_companies = o.company;
  if (o.minRating) {
    params["vote_average.gte"] = o.minRating;
    params["vote_count.gte"] = 20; // a rating only means something with a few votes behind it
  }
  if (o.sort === "top") {
    params.sort_by = "vote_average.desc";
    params["vote_count.gte"] = Math.max(Number(params["vote_count.gte"] || 0), o.country || o.company || o.year ? 50 : 300); // keeps one-vote wonders out of the top
  } else if (o.sort === "new") {
    params.sort_by = `${dateField}.desc`;
    params[`${dateField}.lte`] = new Date().toISOString().slice(0, 10);
    params["vote_count.gte"] = 3;
  } else {
    params.sort_by = "popularity.desc";
  }
  return get<RawPage>(`/discover/${kind}`, params, signal).then((r) => toPage(r, kind));
}

/** Search every movie and series on TMDB by name. */
export const searchAll = (query: string, page: number, signal?: AbortSignal) =>
  get<RawPage>("/search/multi", { query, page, include_adult: "false" }, signal).then((r) => toPage(r));

export const recommendations = (kind: MediaKind, id: number, signal?: AbortSignal) =>
  get<RawPage>(`/${kind}/${id}/recommendations`, {}, signal).then((r) => toPage(r, kind).items);

export const genres = (kind: MediaKind) =>
  cached(`genres:${kind}`, () => get<{ genres: Named[] }>(`/genre/${kind}/list`).then((r) => r.genres));

export type Country = { code: string; name: string };
export const countries = () =>
  cached("countries", () =>
    get<{ iso_3166_1: string; english_name: string }[]>("/configuration/countries").then((r) =>
      r.map((c) => ({ code: c.iso_3166_1, name: c.english_name })).sort((a, b) => a.name.localeCompare(b.name)),
    ),
  );

export type Language = { code: string; name: string };
export const languages = () =>
  cached("languages", () =>
    get<{ iso_639_1: string; english_name: string }[]>("/configuration/languages").then((r) =>
      r
        .filter((l) => l.english_name && l.iso_639_1 !== "xx")
        .map((l) => ({ code: l.iso_639_1, name: l.english_name }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    ),
  );

export type Company = { id: number; name: string; country: string };
/** Find a production company or studio by name, to browse everything it has made. */
export const searchCompanies = (query: string, signal?: AbortSignal) =>
  get<{ results?: { id: number; name: string; origin_country?: string }[] }>("/search/company", { query }, signal).then((r) =>
    (r.results || []).slice(0, 8).map((c) => ({ id: c.id, name: c.name, country: c.origin_country || "" })),
  );

export async function details(kind: MediaKind, id: number, signal?: AbortSignal): Promise<TitleDetails> {
  const r = await get<RawDetails>(
    `/${kind}/${id}`,
    { append_to_response: "videos,credits,recommendations,watch/providers", include_video_language: "en,null" },
    signal,
  );
  const base = toSummary(r, kind);
  const vids = (r.videos?.results || []).filter((v) => v.site === "YouTube");
  const trailer =
    vids.find((v) => v.type === "Trailer" && v.official) || vids.find((v) => v.type === "Trailer") || vids.find((v) => v.type === "Teaser");

  let trailerKey = trailer?.key || null;
  if (!trailerKey) {
    // Nothing in English: accept a trailer in any language rather than none at all.
    try {
      const any = await get<{ results?: { key: string; site: string; type: string }[] }>(`/${kind}/${id}/videos`, { language: "any" }, signal);
      const yt = (any.results || []).filter((v) => v.site === "YouTube");
      trailerKey = (yt.find((v) => v.type === "Trailer") || yt.find((v) => v.type === "Teaser") || yt[0])?.key || null;
    } catch {
      // The page still works without a trailer.
    }
  }

  const availability: Record<string, Availability> = {};
  for (const [code, a] of Object.entries(r["watch/providers"]?.results || {})) {
    availability[code] = {
      link: a.link || "",
      free: toProviders(a.free),
      ads: toProviders(a.ads),
      stream: toProviders(a.flatrate),
      rent: toProviders(a.rent),
      buy: toProviders(a.buy),
    };
  }

  return {
    ...base,
    kind,
    tagline: r.tagline || "",
    length:
      kind === "movie"
        ? fmtRuntime(r.runtime)
        : r.number_of_seasons
          ? `${r.number_of_seasons} ${r.number_of_seasons === 1 ? "season" : "seasons"}`
          : "",
    status: r.status || "",
    genres: r.genres || [],
    countries: r.origin_country || (r.production_countries || []).map((c) => c.iso_3166_1),
    language: r.original_language || "",
    cast: (r.credits?.cast || []).slice(0, 14).map((c) => ({
      id: c.id,
      name: c.name,
      character: c.character || "",
      photo: c.profile_path || null,
    })),
    trailerKey,
    recommendations: toPage(r.recommendations || {}, kind).items,
    availability,
  };
}

// ---------- Display helpers ----------

export const regionName = (code: string) => {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) || code;
  } catch {
    return code;
  }
};

export const languageName = (code: string) => {
  try {
    return new Intl.DisplayNames(["en"], { type: "language" }).of(code) || code;
  } catch {
    return code;
  }
};

/** The visitor's own country, guessed from the browser language (for example en-KE gives KE). */
export const guessRegion = () => {
  try {
    return new Intl.Locale(navigator.language).region || "";
  } catch {
    return "";
  }
};
