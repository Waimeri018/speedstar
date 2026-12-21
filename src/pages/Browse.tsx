import { useSearchParams } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { usePaged } from "../hooks/usePaged";
import { countries, discover, genres, hasToken, languages, type MediaKind, type Sort } from "../lib/tmdb";
import CompanyFilter from "../components/CompanyFilter";
import SetupNotice from "../components/SetupNotice";
import Tile from "../components/Tile";

type Props = { kind: MediaKind; heading: string; blurb: string; noun: [string, string] };

const SORTS: { value: Sort; label: string }[] = [
  { value: "popular", label: "Most popular" },
  { value: "top", label: "Highest rated" },
  { value: "new", label: "Newest" },
];
const RATINGS = ["5", "6", "7", "8"];
const thisYear = new Date().getFullYear();
const YEARS = Array.from({ length: thisYear + 2 - 1900 }, (_, i) => String(thisYear + 1 - i));

const box = "mt-1 block w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-cream";
const label = "block text-sm text-muted";

/** Browse every film or series on TMDB. Combine filters to reach any title in the world. */
const Browse = ({ kind, heading, blurb, noun }: Props) => {
  const [params, setParams] = useSearchParams();
  const get = (k: string) => params.get(k) || "";
  const genre = get("genre");
  const country = get("country");
  const year = get("year");
  const language = get("lang");
  const minRating = get("minr");
  const company = get("company");
  const companyName = get("cn");
  const sort = (SORTS.find((s) => s.value === params.get("sort"))?.value ?? "popular") as Sort;

  const genreList = useAsync(() => genres(kind), [kind]);
  const countryList = useAsync(() => countries(), []);
  const languageList = useAsync(() => languages(), []);
  const list = usePaged(
    (page, signal) => discover(kind, { page, genre, country, sort, year, language, minRating, company }, signal),
    [kind, genre, country, sort, year, language, minRating, company],
    (t) => `${t.kind}-${t.id}`,
  );

  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const pickCompany = (id: string, name: string) => {
    const next = new URLSearchParams(params);
    next.set("company", id);
    next.set("cn", name);
    setParams(next, { replace: true });
  };
  const clearCompany = () => {
    const next = new URLSearchParams(params);
    next.delete("company");
    next.delete("cn");
    setParams(next, { replace: true });
  };

  const anyFilter = genre || country || year || language || minRating || company || sort !== "popular";

  return (
    <>
      <h1 className="mt-8 text-4xl font-extrabold">{heading}</h1>
      <p className="mt-1 text-muted">{blurb}</p>

      <SetupNotice />

      {hasToken && (
        <div className="mt-6 grid grid-cols-2 items-end gap-3 sm:grid-cols-3 lg:grid-cols-4">
          <label className={label}>
            Genre
            <select className={box} value={genre} onChange={(e) => setFilter("genre", e.target.value)}>
              <option value="">All genres</option>
              {genreList.data?.map((g) => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </label>
          <label className={label}>
            Made in
            <select className={box} value={country} onChange={(e) => setFilter("country", e.target.value)}>
              <option value="">Anywhere in the world</option>
              {countryList.data?.map((c) => (
                <option key={c.code} value={c.code}>{c.name}</option>
              ))}
            </select>
          </label>
          <label className={label}>
            Original language
            <select className={box} value={language} onChange={(e) => setFilter("lang", e.target.value)}>
              <option value="">Any language</option>
              {languageList.data?.map((l) => (
                <option key={l.code} value={l.code}>{l.name}</option>
              ))}
            </select>
          </label>
          <label className={label}>
            Year
            <select className={box} value={year} onChange={(e) => setFilter("year", e.target.value)}>
              <option value="">Any year</option>
              {YEARS.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </label>
          <label className={label}>
            Rating
            <select className={box} value={minRating} onChange={(e) => setFilter("minr", e.target.value)}>
              <option value="">Any rating</option>
              {RATINGS.map((r) => (
                <option key={r} value={r}>{r}+ out of 10</option>
              ))}
            </select>
          </label>
          <label className={label}>
            Sort by
            <select className={box} value={sort} onChange={(e) => setFilter("sort", e.target.value === "popular" ? "" : e.target.value)}>
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </label>
          <CompanyFilter selectedName={company ? companyName || "Selected studio" : ""} onPick={pickCompany} onClear={clearCompany} />
        </div>
      )}

      {hasToken && anyFilter && (
        <button type="button" onClick={() => setParams({}, { replace: true })} className="mt-3 text-sm font-semibold text-star underline">
          Clear all filters
        </button>
      )}

      {hasToken && (
        <p className="mt-6 text-sm text-muted" aria-live="polite">
          {list.items.length > 0 && `Showing ${list.items.length.toLocaleString()} of ${list.total.toLocaleString()} ${noun[1]}`}
        </p>
      )}

      <div className="mt-3 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {list.items.map((t, i) => (
          <Tile key={`${t.kind}-${t.id}`} item={t} priority={i < 6} />
        ))}
        {list.loading &&
          Array.from({ length: list.items.length ? 6 : 12 }, (_, i) => (
            <div key={`sk${i}`} className="aspect-[2/3] animate-pulse rounded-xl bg-surface" aria-hidden="true" />
          ))}
      </div>

      {hasToken && list.error && (
        <p role="alert" className="mt-6 text-muted">
          {list.error}{" "}
          <button type="button" onClick={list.retry} className="font-semibold text-star underline">Try again</button>
        </p>
      )}

      {hasToken && !list.loading && !list.error && list.items.length === 0 && (
        <p className="mt-6 text-muted">Nothing matches those filters. Try removing one.</p>
      )}

      {list.hasMore && !list.loading && (
        <div className="mt-8 text-center">
          <button type="button" onClick={list.loadMore} className="rounded-full bg-star px-8 py-3 font-bold text-black hover:brightness-110">
            Show more {noun[1]}
          </button>
        </div>
      )}
      {!list.hasMore && !list.loading && list.items.length > 0 && (
        <p className="mt-8 text-center text-sm text-muted">
          That is the end of this list. TMDB shows up to 10,000 results at a time, so add a year, genre or country to see more.
        </p>
      )}
    </>
  );
};

export default Browse;
