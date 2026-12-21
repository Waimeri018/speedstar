import { library } from "../data/library";
import type { MediaKind } from "./tmdb";

export type WatchSource = { type: "file" | "frame"; src: string; credit: string };

const isFile = (u: string) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(u);

/** The free video you have added for this title in src/data/library.ts, if any. */
export function findInLibrary(kind: MediaKind, tmdbId: number): WatchSource | null {
  const e = library.find((l) => l.kind === kind && l.tmdbId === tmdbId && /^https:\/\//i.test(l.watch));
  return e ? { type: isFile(e.watch) ? "file" : "frame", src: e.watch, credit: e.credit || "" } : null;
}
