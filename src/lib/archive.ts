// A second, free source: the Internet Archive's "Feature Films" collection.
// These are full-length films (mostly public-domain classics) that can be streamed legally for free.
import { TmdbError } from "./tmdb";

const SEARCH = "https://archive.org/advancedsearch.php";
const PAGE_SIZE = 24;

export type ArchiveFilm = {
  id: string;
  title: string;
  year: string;
  description: string;
  poster: string;
  embed: string;
  page: string;
};

export type ArchivePage = { items: ArchiveFilm[]; page: number; totalPages: number; totalResults: number };

type RawDoc = { identifier: string; title?: string | string[]; year?: string | number; description?: string | string[] };

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || "";

/** The Archive stores descriptions as HTML. Show them as plain, safe text. */
const toText = (html: string) => {
  const spaced = html.replace(/<(br|\/p|\/div|\/li)[^>]*>/gi, " ");
  try {
    const doc = new DOMParser().parseFromString(spaced, "text/html");
    doc.querySelectorAll("script, style").forEach((n) => n.remove());
    return (doc.body.textContent || "").replace(/\s+/g, " ").trim();
  } catch {
    return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }
};

const toFilm = (d: RawDoc): ArchiveFilm => ({
  id: d.identifier,
  title: first(d.title) || d.identifier,
  year: d.year ? String(d.year).slice(0, 4) : "",
  description: toText(first(d.description)),
  poster: `https://archive.org/services/img/${d.identifier}`,
  embed: `https://archive.org/embed/${d.identifier}`,
  page: `https://archive.org/details/${d.identifier}`,
});

async function run(q: string, page: number, sort: string | null, signal?: AbortSignal): Promise<ArchivePage> {
  const url = new URL(SEARCH);
  url.searchParams.set("q", q);
  for (const f of ["identifier", "title", "year", "description"]) url.searchParams.append("fl[]", f);
  if (sort) url.searchParams.append("sort[]", sort);
  url.searchParams.set("rows", String(PAGE_SIZE));
  url.searchParams.set("page", String(page));
  url.searchParams.set("output", "json");
  const res = await fetch(url, { signal });
  if (!res.ok) throw new TmdbError(res.status, `Internet Archive responded ${res.status}`);
  const body = (await res.json()) as { response?: { numFound?: number; docs?: RawDoc[] } };
  const total = body.response?.numFound || 0;
  return {
    items: (body.response?.docs || []).filter((d) => d.identifier).map(toFilm),
    page,
    totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    totalResults: total,
  };
}

const BASE = "collection:feature_films AND mediatype:movies";

/** Free full-length films, most-watched first, or matching a title search. */
export function classics(query: string, page: number, signal?: AbortSignal) {
  const words = query.replace(/[^\p{L}\p{N}\s]/gu, " ").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return run(BASE, page, "downloads desc", signal);
  return run(`${BASE} AND title:(${words.join(" AND ")})`, page, null, signal);
}

export const isArchiveId = (id: string) => /^[A-Za-z0-9._-]{1,200}$/.test(id);

export async function classic(id: string, signal?: AbortSignal): Promise<ArchiveFilm> {
  const r = await run(`identifier:"${id}"`, 1, null, signal);
  if (!r.items[0]) throw new TmdbError(404, "not found");
  return r.items[0];
}

const normalize = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/^(the|a|an) /, "");

/**
 * Looks for a free, full-length copy of a film in the Internet Archive.
 * The match is strict, so a remake or a different film with a similar name is never shown by mistake:
 * the title must be the same, and the year within one year (or, if the Archive lists no year, the film must be from 1970 or earlier).
 */
export async function findFreeFilm(title: string, year: string, signal?: AbortSignal): Promise<ArchiveFilm | null> {
  const y = Number(year);
  if (!y) return null;
  const words = title.replace(/[^\p{L}\p{N}\s]/gu, " ").trim().split(/\s+/).filter(Boolean).slice(0, 6);
  if (!words.length) return null;
  const r = await run(`${BASE} AND title:(${words.join(" AND ")})`, 1, "downloads desc", signal);
  const want = normalize(title);
  return (
    r.items.find((f) => {
      if (normalize(f.title) !== want) return false;
      const fy = Number(f.year);
      return fy ? Math.abs(fy - y) <= 1 : y <= 1970;
    }) ?? null
  );
}
