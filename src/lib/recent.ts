import type { MediaKind } from "./tmdb";

export type Recent = { id: number; kind: MediaKind; title: string };

const KEY = "speedstar:recent";

/** Titles this visitor opened lately, newest first. Used for "Because you viewed" rows. */
export const getRecent = (): Recent[] => {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((r): r is Recent => !!r && typeof r.id === "number" && (r.kind === "movie" || r.kind === "tv") && typeof r.title === "string")
      .slice(0, 10);
  } catch {
    return [];
  }
};

export const addRecent = (r: Recent) => {
  try {
    const next = [r, ...getRecent().filter((x) => !(x.id === r.id && x.kind === r.kind))].slice(0, 10);
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked (private mode). The site still works without it.
  }
};
