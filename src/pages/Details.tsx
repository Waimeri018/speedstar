import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { REFRESH_SECONDS } from "../lib/config";
import { addRecent } from "../lib/recent";
import { findFreeFilm } from "../lib/archive";
import { findInLibrary, type WatchSource } from "../lib/library";
import { details, img, languageName, regionName, type MediaKind } from "../lib/tmdb";
import Rating from "../components/Rating";
import Rail from "../components/Rail";
import SetupNotice from "../components/SetupNotice";
import Tile from "../components/Tile";

const Trailer = ({ videoKey, title, playing, onPlay }: { videoKey: string; title: string; playing: boolean; onPlay: () => void }) => (
  <div id="trailer" className="aspect-video w-full overflow-hidden rounded-xl bg-surface">
    {playing ? (
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1&rel=0`}
        title={`${title} trailer`}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    ) : (
      <button type="button" onClick={onPlay} className="group relative block h-full w-full" aria-label={`Play ${title} trailer`}>
        <img src={`https://i.ytimg.com/vi/${videoKey}/hqdefault.jpg`} alt="" className="h-full w-full object-cover" />
        <span className="absolute inset-0 grid place-items-center bg-black/30 transition group-hover:bg-black/10">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-star text-2xl text-black">&#9654;</span>
        </span>
      </button>
    )}
  </div>
);

const Details = () => {
  const { kind = "", id = "" } = useParams();
  const valid = (kind === "movie" || kind === "tv") && /^\d+$/.test(id);
  const { data: d, error, loading, retry } = useAsync(
    (signal) => (valid ? details(kind as MediaKind, Number(id), signal) : Promise.reject(new Error("bad-link"))),
    [kind, id],
    REFRESH_SECONDS,
  );
  const [trailerPlaying, setTrailerPlaying] = useState(false);
  const [filmPlaying, setFilmPlaying] = useState(false);

  // A free full version: first anything you added in src/data/library.ts, then a strict match in the Internet Archive.
  const fromLibrary = d ? findInLibrary(d.kind, d.id) : null;
  const archive = useAsync(
    (signal) => (d && d.kind === "movie" && !fromLibrary ? findFreeFilm(d.title, d.year, signal) : Promise.resolve(null)),
    [d ? `${d.kind}-${d.id}` : ""],
  );
  const source: WatchSource | null =
    fromLibrary || (archive.data ? { type: "frame", src: archive.data.embed, credit: "Streamed free from the Internet Archive." } : null);
  const checking = !!d && !fromLibrary && d.kind === "movie" && archive.loading;

  // Runs when a different title opens, not on every background refresh.
  const openedId = d ? `${d.kind}-${d.id}` : "";
  useEffect(() => {
    setTrailerPlaying(false);
    setFilmPlaying(false);
    if (d) {
      addRecent({ id: d.id, kind: d.kind, title: d.title });
      window.scrollTo?.(0, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openedId]);

  const playTrailer = () => {
    setTrailerPlaying(true);
    document.getElementById("trailer")?.scrollIntoView?.({ behavior: "smooth", block: "center" });
  };
  const playFilm = () => {
    setFilmPlaying(true);
    document.getElementById("watch")?.scrollIntoView?.({ behavior: "smooth", block: "center" });
  };

  if (!valid) {
    return (
      <div className="mt-12 text-center">
        <h1 className="text-3xl font-extrabold">That link does not look right</h1>
        <Link to="/" className="mt-4 inline-block font-semibold text-star underline">Back to Home</Link>
      </div>
    );
  }

  return (
    <>
      <SetupNotice />

      {loading && (
        <div className="mt-8 flex flex-col gap-6 md:flex-row" aria-busy="true">
          <div className="aspect-[2/3] w-48 animate-pulse rounded-xl bg-surface md:w-64" />
          <div className="flex-1 space-y-4">
            <div className="h-10 w-2/3 animate-pulse rounded bg-surface" />
            <div className="h-5 w-1/3 animate-pulse rounded bg-surface" />
            <div className="h-28 animate-pulse rounded bg-surface" />
          </div>
        </div>
      )}

      {error && !loading && (
        <p role="alert" className="mt-10 text-muted">
          {error}{" "}
          <button type="button" onClick={retry} className="font-semibold text-star underline">Try again</button>
        </p>
      )}

      {d && (
        <>
          <section className="relative -mx-4 overflow-hidden sm:-mx-8 lg:-mx-14">
            {d.backdrop && <img src={img(d.backdrop, "w1280")} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />}
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/30" />
            <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-10 pt-10 sm:px-8 md:flex-row lg:px-14">
              <div className="w-44 shrink-0 self-start overflow-hidden rounded-xl bg-surface ring-1 ring-white/10 md:w-64">
                {d.poster ? (
                  <img src={img(d.poster, "w500")} alt={`${d.title} poster`} className="aspect-[2/3] w-full object-cover" />
                ) : (
                  <div className="grid aspect-[2/3] place-items-center p-4 text-center font-display text-xl font-extrabold">{d.title}</div>
                )}
              </div>

              <div className="flex-1">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-star">{d.kind === "movie" ? "Film" : "Series"}</p>
                <h1 className="mt-1 text-4xl font-extrabold leading-tight sm:text-5xl">
                  {d.title} {d.year && <span className="font-normal text-muted">({d.year})</span>}
                </h1>
                {d.tagline && <p className="mt-2 italic text-cream/80">{d.tagline}</p>}

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <Rating value={d.rating} votes={d.votes} />
                  {d.length && <span>{d.length}</span>}
                  {d.status && <span className="text-muted">{d.status}</span>}
                </div>

                {d.genres.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {d.genres.map((g) => (
                      <li key={g.id}>
                        <Link
                          to={`/${d.kind === "movie" ? "movies" : "series"}?genre=${g.id}`}
                          className="rounded-full border border-line px-3 py-1 text-sm text-muted hover:border-star hover:text-cream"
                        >
                          {g.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                <h2 className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-muted">The story</h2>
                <p className="mt-1 max-w-3xl text-lg text-cream/90">{d.overview || "No description is available yet."}</p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {source && (
                    <button
                      type="button"
                      onClick={playFilm}
                      className="inline-flex items-center gap-2 rounded-md bg-star px-7 py-3 text-lg font-bold text-black hover:brightness-110"
                    >
                      <span aria-hidden="true">&#9654;</span> Watch full {d.kind === "movie" ? "film" : "series"}
                    </button>
                  )}
                  {d.trailerKey && (
                    <button
                      type="button"
                      onClick={playTrailer}
                      className="inline-flex items-center gap-2 rounded-md bg-cream px-6 py-3 font-bold text-ink hover:bg-cream/80"
                    >
                      <span aria-hidden="true">&#9654;</span> Play trailer
                    </button>
                  )}
                </div>
                <p className="mt-3 max-w-xl text-sm text-muted" aria-live="polite">
                  {checking && "Checking for a free full version\u2026"}
                  {!checking && !source && (
                    <>
                      A free full version of this {d.kind === "movie" ? "film" : "series"} is not in our library yet.{" "}
                      <Link to="/classics" className="text-star underline">Browse free full-length films</Link>
                    </>
                  )}
                </p>

                <dl className="mt-6 grid max-w-xl gap-1 text-sm sm:grid-cols-2">
                  {d.countries.length > 0 && (
                    <div><dt className="inline text-muted">Made in: </dt><dd className="inline">{d.countries.map(regionName).join(", ")}</dd></div>
                  )}
                  {d.language && (
                    <div><dt className="inline text-muted">Original language: </dt><dd className="inline">{languageName(d.language)}</dd></div>
                  )}
                </dl>
              </div>
            </div>
          </section>

          <div className="mx-auto mt-8 max-w-6xl space-y-12">
            {source && (
              <section id="watch" aria-labelledby="watch-h" className="scroll-mt-24">
                <h2 id="watch-h" className="mb-3 text-2xl font-bold">Watch full {d.kind === "movie" ? "film" : "series"}</h2>
                <div className="aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-black">
                  {filmPlaying ? (
                    source.type === "file" ? (
                      <video className="h-full w-full" src={source.src} controls autoPlay playsInline title={`${d.title}`} />
                    ) : (
                      <iframe className="h-full w-full" src={source.src} title={`Watch ${d.title}`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                    )
                  ) : (
                    <button type="button" onClick={playFilm} className="group relative block h-full w-full" aria-label={`Play ${d.title}`}>
                      {(d.backdrop || d.poster) && (
                        <img src={img((d.backdrop || d.poster) as string, d.backdrop ? "w780" : "w500")} alt="" className="h-full w-full object-cover opacity-70" />
                      )}
                      <span className="absolute inset-0 grid place-items-center">
                        <span className="grid h-20 w-20 place-items-center rounded-full bg-star text-3xl text-black transition group-hover:scale-105">&#9654;</span>
                      </span>
                    </button>
                  )}
                </div>
                {source.credit && <p className="mt-2 text-xs text-muted">{source.credit}</p>}
              </section>
            )}

            {d.trailerKey && (
              <section aria-labelledby="trailer-h">
                <h2 id="trailer-h" className="mb-3 text-2xl font-bold">Trailer</h2>
                <div className="max-w-3xl"><Trailer videoKey={d.trailerKey} title={d.title} playing={trailerPlaying} onPlay={playTrailer} /></div>
              </section>
            )}

            {d.cast.length > 0 && (
              <section aria-labelledby="cast-h">
                <h2 id="cast-h" className="mb-3 text-2xl font-bold">Cast</h2>
                <ul className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
                  {d.cast.map((c) => (
                    <li key={c.id} className="w-28 shrink-0 text-center">
                      {c.photo ? (
                        <img src={img(c.photo, "w185")} alt="" loading="lazy" className="aspect-square w-full rounded-full object-cover object-top" />
                      ) : (
                        <div className="grid aspect-square w-full place-items-center rounded-full bg-surface text-2xl font-bold text-muted">{c.name.charAt(0)}</div>
                      )}
                      <p className="mt-2 text-sm font-semibold leading-tight">{c.name}</p>
                      {c.character && <p className="text-xs text-muted">{c.character}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {d.recommendations.length > 0 && (
            <Rail title="Recommended for you" subtitle={`Because you are looking at ${d.title}`}>
              {d.recommendations.map((t) => (
                <div key={`${t.kind}-${t.id}`} className="w-36 shrink-0 snap-start sm:w-40">
                  <Tile item={t} />
                </div>
              ))}
            </Rail>
          )}
        </>
      )}
    </>
  );
};

export default Details;
