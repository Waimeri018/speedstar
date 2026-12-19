import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { findTitle, isNew, lengthLabel, moreLike } from "../data/catalogue";
import TitleArt from "./TitleArt";

/** Details panel, opened with ?title=<id> so it can be linked to directly. */
const TitleModal = () => {
  const [params, setParams] = useSearchParams();
  const t = findTitle(params.get("title"));
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (t && !d.open) d.showModal();
    if (t) d.scrollTop = 0;
    if (!t && d.open) d.close();
  }, [t]);

  const close = () => {
    const next = new URLSearchParams(params);
    next.delete("title");
    setParams(next, { replace: true });
  };

  return (
    <dialog
      ref={dialog}
      aria-label={t ? `${t.title} details` : undefined}
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[min(56rem,calc(100%-1.5rem))] max-h-[calc(100vh-3rem)] overflow-y-auto rounded-xl bg-surface p-0 text-cream shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      {t && (
        <>
          <div className="relative">
            <TitleArt title={t} className="aspect-[16/8]" nameClass="text-4xl sm:text-6xl !left-6 !bottom-20 sm:!left-10" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface to-transparent" />
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-ink/80 text-xl hover:bg-ink"
            >
              &times;
            </button>
            <div className="absolute bottom-5 left-6 flex gap-3 sm:left-10">
              <Link
                to={`/watch/${t.id}`}
                className="inline-flex items-center gap-2 rounded-md bg-cream px-6 py-2.5 font-bold text-ink hover:bg-cream/80"
              >
                <span aria-hidden="true">&#9654;</span> Play
              </Link>
              <Link
                to="/account"
                className="grid h-11 w-11 place-items-center rounded-full border-2 border-white/50 text-xl hover:border-white"
                aria-label={`Add ${t.title} to My List`}
                title="Add to My List"
              >
                +
              </Link>
            </div>
          </div>

          <div className="grid gap-6 px-6 pb-8 pt-2 sm:grid-cols-[2fr_1fr] sm:px-10">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="font-bold text-emerald-400">{t.match}% match</span>
                <span>{t.year}</span>
                <span className="rounded border border-white/40 px-1.5 text-xs">{t.rating}</span>
                <span>{lengthLabel(t)}</span>
                {isNew(t) && <span className="rounded bg-live px-2 py-0.5 text-[11px] font-bold uppercase text-white">New</span>}
              </div>
              {t.top && <p className="mt-3 font-bold">#{t.top} in Top 10 today</p>}
              <p className="mt-3 text-cream/90">{t.synopsis}</p>
            </div>
            <dl className="space-y-2 text-sm">
              <div><dt className="inline text-muted">Type: </dt><dd className="inline">{t.kind === "movie" ? "Film" : "Series"}</dd></div>
              <div><dt className="inline text-muted">Genres: </dt><dd className="inline">{t.genres.join(", ")}</dd></div>
              <div><dt className="inline text-muted">Maturity: </dt><dd className="inline">{t.rating}</dd></div>
            </dl>
          </div>

          <div className="px-6 pb-10 sm:px-10">
            <h2 className="text-xl font-bold">More like this</h2>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {moreLike(t).map((o) => (
                <li key={o.id}>
                  <Link
                    to={{ search: `?title=${o.id}` }}
                    replace
                    className="block overflow-hidden rounded-lg bg-ink/60 ring-1 ring-white/5 hover:ring-star/70"
                  >
                    <TitleArt title={o} className="aspect-video" nameClass="text-sm" />
                    <div className="flex items-center gap-2 px-3 py-2 text-xs">
                      <span className="font-bold text-emerald-400">{o.match}%</span>
                      <span className="rounded border border-white/40 px-1">{o.rating}</span>
                      <span className="text-muted">{o.year}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </dialog>
  );
};

export default TitleModal;
