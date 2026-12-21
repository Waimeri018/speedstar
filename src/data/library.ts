// YOUR FREE LIBRARY: films and series you have the right to show.
// Examples: your own productions, or titles whose owners gave you permission to host them.
// Add one entry per title. When someone opens that title, the Watch button plays it on your site.
//
//   kind:   "movie" or "tv"
//   tmdbId: the number at the end of the title's page on themoviedb.org
//           (for example themoviedb.org/movie/603 means tmdbId 603)
//   watch:  where the video lives. Use ONE of:
//           - a YouTube or Vimeo embed link, such as "https://www.youtube.com/embed/VIDEO_ID"
//           - a link to a video file ending in .mp4 or .webm, hosted by you
//           - an Internet Archive embed link, such as "https://archive.org/embed/IDENTIFIER"
//   credit: (optional) a short line shown under the player
//
// Only https:// links are accepted.

export type LibraryEntry = { kind: "movie" | "tv"; tmdbId: number; watch: string; credit?: string };

export const library: LibraryEntry[] = [
  // { kind: "movie", tmdbId: 12345, watch: "https://www.youtube.com/embed/VIDEO_ID", credit: "Courtesy of the filmmaker" },
  // { kind: "tv", tmdbId: 67890, watch: "https://example.com/my-series/episode-1.mp4" },
];
