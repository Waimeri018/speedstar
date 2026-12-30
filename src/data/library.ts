// YOUR FREE LIBRARY: films and series you have the right to show.
// Examples: your own productions, titles whose owners gave you permission, or your own media server.
// Add one entry per title. When you open that title, the Play button plays it on your site.
//
//   kind:    "movie" or "tv"
//   tmdbId:  the number at the end of the title's page on themoviedb.org
//            (themoviedb.org/movie/603 means tmdbId 603)
//   watch:   ONE video link, or use servers (below) for several
//   servers: several links for the same title, so you can switch if one is slow or down.
//            Each is { name: "Server name", watch: "link" }. The name is optional.
//   credit:  (optional) a short line shown under the player
//   episodes: (series only) one line per episode, each with its own watch or servers
//
// A video link can be:
//   - a YouTube or Vimeo embed, such as "https://www.youtube.com/embed/VIDEO_ID"
//   - a video file ending in .mp4 or .webm, hosted by you
//   - an Internet Archive embed, such as "https://archive.org/embed/IDENTIFIER"
// Only https:// links are accepted.

export type Server = { name?: string; watch: string };
export type LibraryEpisode = { season: number; episode: number; watch?: string; servers?: Server[] };
export type LibraryEntry = {
  kind: "movie" | "tv";
  tmdbId: number;
  watch?: string;
  servers?: Server[];
  credit?: string;
  episodes?: LibraryEpisode[];
};

export const library: LibraryEntry[] = [
  // A film with two servers:
  // {
  //   kind: "movie",
  //   tmdbId: 12345,
  //   servers: [
  //     { name: "Main", watch: "https://www.youtube.com/embed/VIDEO_ID" },
  //     { name: "Backup", watch: "https://example.com/film.mp4" },
  //   ],
  //   credit: "Courtesy of the filmmaker",
  // },
  //
  // A series with episodes:
  // {
  //   kind: "tv",
  //   tmdbId: 67890,
  //   episodes: [
  //     { season: 1, episode: 1, watch: "https://example.com/show/s1e1.mp4" },
  //     { season: 1, episode: 2, servers: [{ watch: "https://example.com/s1e2-a.mp4" }, { watch: "https://example.com/s1e2-b.mp4" }] },
  //   ],
  // },
];
