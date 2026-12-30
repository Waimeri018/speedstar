import { library, type Server } from "../data/library";
import type { MediaKind } from "./tmdb";

/** One server that can play a title or episode. */
export type WatchSource = { type: "file" | "frame"; src: string; name: string; credit: string };

const isFile = (u: string) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(u);
const secure = (u: string) => /^https:\/\//i.test(u);

const toSources = (watch: string | undefined, servers: Server[] | undefined, credit: string): WatchSource[] =>
  [...(watch ? [{ watch }] : []), ...(servers || [])]
    .filter((s) => secure(s.watch))
    .map((s, i) => ({ type: isFile(s.watch) ? "file" : "frame", src: s.watch, name: ("name" in s && s.name) || `Server ${i + 1}`, credit }));

/** The servers you added in src/data/library.ts for a whole film (or a whole series in one video). */
export function findInLibrary(kind: MediaKind, tmdbId: number): WatchSource[] {
  const e = library.find((l) => l.kind === kind && l.tmdbId === tmdbId);
  return e ? toSources(e.watch, e.servers, e.credit || "") : [];
}

/** The servers you added for one episode of a series. */
export function findEpisode(tmdbId: number, season: number, episode: number): WatchSource[] {
  const e = library.find((l) => l.kind === "tv" && l.tmdbId === tmdbId);
  const ep = e?.episodes?.find((x) => x.season === season && x.episode === episode);
  return ep ? toSources(ep.watch, ep.servers, e?.credit || "") : [];
}

/** Which episodes of a series have a video, as "season-episode" keys such as "1-3". */
export function episodesInLibrary(tmdbId: number): Set<string> {
  const e = library.find((l) => l.kind === "tv" && l.tmdbId === tmdbId);
  const keys = new Set<string>();
  for (const x of e?.episodes || []) if (toSources(x.watch, x.servers, "").length) keys.add(`${x.season}-${x.episode}`);
  return keys;
}
