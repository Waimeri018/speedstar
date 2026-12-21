import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { REFRESH_SECONDS } from "../lib/config";
import { addRecent } from "../lib/recent";
import { details, guessRegion, img, languageName, regionName, type MediaKind } from "../lib/tmdb";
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
  const [region, setRegion] = useState("");
  const [playing, setPlaying] = useState(false);

  // Runs when a different title opens, not on every background refresh.
  const openedId = d ? `${d.kind}-${d.id}` : "";
  useEffect(() => {
    setPlaying(false);
    if (d) {
      addRecent({ id: d.id, kind: d.kind, title: d.title });
      window.scrollTo?.(0, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openedId]);

  const regions = useMemo(() => (d ? Object.keys(d.availability).sort((a, b) => regionName(a).localeCompare(regionName(b))) : []), [d]);
  const activeRegion = useMemo(() => {
    if (!d) return "";
    if (region && d.availability[region]) return region;
    const mine = guessRegion();
    if (mine && d.availability[mine]) return mine;
    return d.availability.US ? "US" : regions[0] || "";
  }, [d, region, regions]);
  const where = d && activeRegion ? d.availability[activeRegion] : undefined;

  const playTrailer = () => {
    setPlaying(true);
    document.getElementById("trailer")?.scrollIntoView?.({ behavior: "smooth", block: "center" });
  };
  // The best way to watch right now: free first, then a subscription service, then rent or buy.
  const watchLabel = where
    ? where.free.length || where.ads.length
      ? "Watch free now"
      : where.stream.length
        ? "Watch now"
        : where.rent.length || where.buy.length
          ? "Rent or buy"
          : ""
    : "";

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

                <div className="mt-6 flex flex-wrap gap-3">
                  {d.trailerKey && (
                    <button
                      type="button"
                      onClick={playTrailer}
                      className="inline-flex items-center gap-2 rounded-md bg-cream px-6 py-3 font-bold text-ink hover:bg-cream/80"
                    >
                      <span aria-hidden="true">&#9654;</span> Play trailer
                    </button>
                  )}
                  {watchLabel && where?.link ? (
                    <a
                      href={where.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-star px-6 py-3 font-bold text-black hover:brightness-110"
                    >
                      {watchLabel} <span aria-hidden="true">&#8599;</span>
                    </a>
                  ) : (
                    <a href="#where" className="inline-flex items-center rounded-md bg-white/15 px-6 py-3 font-bold hover:bg-white/25">
                      Where to watch
                    </a>
                  )}
                </div>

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
            {d.trailerKey && (
              <section aria-labelledby="trailer-h">
                <h2 id="trailer-h" className="mb-3 text-2xl font-bold">Trailer</h2>
                <div className="max-w-3xl"><Trailer videoKey={d.trailerKey} title={d.title} playing={playing} onPlay={playTrailer} /></div>
              </section>
            )}

            <section id="where" aria-labelledby="where-h" className="scroll-mt-24">
              <div className="mb-3 flex flex-wrap items-center gap-4">
                <h2 id="where-h" className="text-2xl font-bold">Where to watch</h2>
                {regions.length > 0 && (
                  <label className="text-sm text-muted">
                    <span className="sr-only">Country</span>
                    <select
                      value={activeRegion}
                      onChange={(e) => setRegion(e.target.value)}
                      className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm text-cream"
                    >
                      {regions.map((r) => (
                        <option key={r} value={r}>{regionName(r)}</option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
              {where ? (
                <div className="space-y-4">
                  {([["Watch free", where.free], ["Free with ads", where.ads], ["Stream with a subscription", where.stream], ["Rent", where.rent], ["Buy", where.buy]] as const).map(
                    ([label, list]) =>
                      list.length > 0 && (
                        <div key={label}>
                          <h3 className="text-sm font-bold uppercase tracking-wide text-muted">{label}</h3>
                          <ul className="mt-2 flex flex-wrap gap-3">
                            {list.map((p) => (
                              <li key={p.id} className="flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-sm">
                                {p.logo && <img src={img(p.logo, "w185")} alt="" className="h-8 w-8 rounded" />}
                                {p.name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ),
                  )}
                  {where.link && (
                    <a href={where.link} target="_blank" rel="noreferrer" className="inline-block text-sm font-semibold text-star underline">
                      See all options for {regionName(activeRegion)}
                    </a>
                  )}
                </div>
              ) : (
                <p className="text-muted">No streaming information is listed for this title yet.</p>
              )}
              <p className="mt-3 text-xs text-muted">Streaming availability data provided by JustWatch.</p>
            </section>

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
