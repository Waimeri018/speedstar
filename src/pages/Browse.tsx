import { useSearchParams } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { usePaged } from "../hooks/usePaged";
import { countries, discover, genres, hasToken, type MediaKind, type Sort } from "../lib/tmdb";
import SetupNotice from "../components/SetupNotice";
import Tile from "../components/Tile";

type Props = { kind: MediaKind; heading: string; blurb: string; noun: [string, string] };

const SORTS: { value: Sort; label: string }[] = [
  { value: "popular", label: "Most popular" },
  { value: "top", label: "Highest rated" },
  { value: "new", label: "Newest" },
];

const select =
  "w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-cream sm:w-auto sm:min-w-[11rem]";

/** Browse every film or series on TMDB, filtered by genre, country and sort order. */
const Browse = ({ kind, heading, blurb, noun }: Props) => {
  const [params, setParams] = useSearchParams();
  const genre = params.get("genre") || "";
  const country = params.get("country") || "";
  const free = params.get("free") || "";
  const sort = (SORTS.find((s) => s.value === params.get("sort"))?.value ?? "popular") as Sort;

  const genreList = useAsync(() => genres(kind), [kind]);
  const countryList = useAsync(() => countries(), []);
  const list = usePaged((page, signal) => discover(kind, { page, genre, country, sort, freeIn: free }, signal), [kind, genre, country, sort, free]);

  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  return (
    <>
      <h1 className="mt-8 text-4xl font-extrabold">{heading}</h1>
      <p className="mt-1 text-muted">{blurb}</p>

      <SetupNotice />

      {hasToken && (
        <div className="mt-6 flex flex-wrap items-end gap-4">
          <label className="block text-sm text-muted">
            Genre
            <select className={`${select} mt-1 block`} value={genre} onChange={(e) => setFilter("genre", e.target.value)}>
              <option value="">All genres</option>
              {genreList.data?.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-muted">
            Made in
            <select className={`${select} mt-1 block`} value={country} onChange={(e) => setFilter("country", e.target.value)}>
              <option value="">Anywhere in the world</option>
              {countryList.data?.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-muted">
            Free to watch in
            <select className={`${select} mt-1 block`} value={free} onChange={(e) => setFilter("free", e.target.value)}>
              <option value="">Show everything</option>
              {countryList.data?.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-muted">
            Sort by
            <select className={`${select} mt-1 block`} value={sort} onChange={(e) => setFilter("sort", e.target.value === "popular" ? "" : e.target.value)}>
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          {(genre || country || free || sort !== "popular") && (
            <button type="button" onClick={() => setParams({}, { replace: true })} className="pb-2 text-sm font-semibold text-star underline">
              Clear filters
            </button>
          )}
        </div>
      )}

      {hasToken && (
        <p className="mt-6 text-sm text-muted" aria-live="polite">
          {list.items.length > 0 && `Showing ${list.items.length.toLocaleString()} of ${list.total.toLocaleString()} ${noun[1]}`}
        </p>
      )}

      <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {list.items.map((t) => (
          <Tile key={`${t.kind}-${t.id}`} item={t} />
        ))}
        {list.loading &&
          Array.from({ length: list.items.length ? 6 : 12 }, (_, i) => (
            <div key={`sk${i}`} className="aspect-[2/3] animate-pulse rounded-xl bg-surface" aria-hidden="true" />
          ))}
      </div>

      {hasToken && list.error && (
        <p role="alert" className="mt-6 text-muted">
          {list.error}{" "}
          <button type="button" onClick={list.retry} className="font-semibold text-star underline">
            Try again
          </button>
        </p>
      )}

      {hasToken && !list.loading && !list.error && list.items.length === 0 && (
        <p className="mt-6 text-muted">Nothing matches those filters. Try another genre or country.</p>
      )}

      {list.hasMore && !list.loading && (
        <div className="mt-8 text-center">
          <button type="button" onClick={list.loadMore} className="rounded-full bg-star px-8 py-3 font-bold text-black hover:brightness-110">
            Show more {noun[1]}
          </button>
        </div>
      )}
      {!list.hasMore && !list.loading && list.items.length > 0 && (
        <p className="mt-8 text-center text-sm text-muted">That is the end of this list. Change a filter to see more.</p>
      )}
    </>
  );
};

export default Browse;
