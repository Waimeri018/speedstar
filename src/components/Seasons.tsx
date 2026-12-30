import { useState } from "react";
import { useAsync } from "../hooks/useAsync";
import { img, seasonEpisodes, type SeasonInfo } from "../lib/tmdb";
import Chip from "./Chip";

type Props = {
  tvId: number;
  seasons: SeasonInfo[];
  episodeCount: number;
  /** Does this episode have a video you can play? */
  playable: (season: number, episode: number) => boolean;
  onPlay: (season: number, episode: number, name: string) => void;
  current?: { season: number; episode: number } | null;
};

/** How many seasons a series has, how many episodes in each, and every episode of the season you pick. */
const Seasons = ({ tvId, seasons, episodeCount, playable, onPlay, current }: Props) => {
  const first = (seasons.find((s) => s.number > 0) || seasons[0])?.number ?? 1;
  const [season, setSeason] = useState(first);
  const info = seasons.find((s) => s.number === season);
  const { data, error, loading, retry } = useAsync((signal) => seasonEpisodes(tvId, season, signal), [tvId, season]);
  const regular = seasons.filter((s) => s.number > 0).length;

  if (!seasons.length) return null;

  return (
    <section id="episodes" aria-labelledby="seasons-h" className="scroll-mt-24">
      <h2 id="seasons-h" className="text-2xl font-bold">Seasons and episodes</h2>
      <p className="mt-1 text-muted">
        {regular} {regular === 1 ? "season" : "seasons"} &middot; {episodeCount.toLocaleString()} {episodeCount === 1 ? "episode" : "episodes"} in total
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a season">
        {seasons.map((s) => (
          <Chip key={s.number} active={s.number === season} onClick={() => setSeason(s.number)}>
            {`${s.name} (${s.episodes} ${s.episodes === 1 ? "episode" : "episodes"})`}
          </Chip>
        ))}
      </div>

      {info && (
        <p className="mt-4 text-sm text-muted" aria-live="polite">
          {info.name}: {info.episodes} {info.episodes === 1 ? "episode" : "episodes"}
          {info.year && ` \u00b7 first aired ${info.year}`}
        </p>
      )}

      {loading && (
        <div className="mt-3 space-y-3" aria-busy="true">
          {[0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse rounded-xl bg-surface" />)}
        </div>
      )}
      {error && !loading && (
        <p role="alert" className="mt-3 text-muted">
          {error}{" "}
          <button type="button" onClick={retry} className="font-semibold text-star underline">Try again</button>
        </p>
      )}

      {data && (
        <ol className="mt-3 space-y-3">
          {data.map((e) => {
            const ok = playable(season, e.number);
            const isCurrent = current?.season === season && current.episode === e.number;
            return (
              <li key={e.number} className={`flex gap-4 rounded-xl bg-surface p-3 ${isCurrent ? "ring-2 ring-star" : ""}`}>
                {e.still ? (
                  <img src={img(e.still, "w185")} alt="" loading="lazy" className="hidden aspect-video w-36 shrink-0 rounded-lg object-cover sm:block" />
                ) : (
                  <div className="hidden aspect-video w-36 shrink-0 place-items-center rounded-lg bg-line text-2xl font-bold text-muted sm:grid">{e.number}</div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">
                    <span className="text-muted">{e.number}.</span> {e.name}
                  </h3>
                  <p className="text-xs text-muted">
                    {[e.date, e.runtime ? `${e.runtime} min` : ""].filter(Boolean).join(" \u00b7 ")}
                  </p>
                  {e.overview && <p className="mt-1 line-clamp-2 text-sm text-cream/80">{e.overview}</p>}
                </div>
                <div className="shrink-0 self-center">
                  {ok ? (
                    <button
                      type="button"
                      onClick={() => onPlay(season, e.number, e.name)}
                      aria-label={`Play season ${season} episode ${e.number}: ${e.name}`}
                      className="grid h-11 w-11 place-items-center rounded-full bg-star text-black hover:brightness-110"
                    >
                      <span aria-hidden="true">&#9654;</span>
                    </button>
                  ) : (
                    <span className="text-xs text-muted">Not in library yet</span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
};

export default Seasons;
