import { useSearchParams } from "react-router-dom";
import { usePaged } from "../hooks/usePaged";
import { hasToken, searchAll } from "../lib/tmdb";
import SetupNotice from "../components/SetupNotice";
import Tile from "../components/Tile";

/** Search every movie and series by name. */
const Search = () => {
  const [params] = useSearchParams();
  const q = (params.get("q") || "").trim();
  const list = usePaged(
    (page, signal) =>
      q ? searchAll(q, page, signal) : Promise.resolve({ items: [], page: 1, totalPages: 1, totalResults: 0 }),
    [q],
    (t) => `${t.kind}-${t.id}`,
  );

  return (
    <>
      <h1 className="mt-8 text-4xl font-extrabold">{q ? `Results for \u201c${q}\u201d` : "Search"}</h1>
      <SetupNotice />

      {!q && <p className="mt-2 text-muted">Type a film or series name in the search box at the top.</p>}

      {q && hasToken && !list.loading && !list.error && (
        <p className="mt-1 text-muted" aria-live="polite">
          {list.total.toLocaleString()} {list.total === 1 ? "match" : "matches"}
        </p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {list.items.map((t) => (
          <Tile key={`${t.kind}-${t.id}`} item={t} showKind />
        ))}
        {q &&
          list.loading &&
          Array.from({ length: 6 }, (_, i) => (
            <div key={`sk${i}`} className="aspect-[2/3] animate-pulse rounded-xl bg-surface" aria-hidden="true" />
          ))}
      </div>

      {q && hasToken && list.error && (
        <p role="alert" className="mt-6 text-muted">
          {list.error}{" "}
          <button type="button" onClick={list.retry} className="font-semibold text-star underline">
            Try again
          </button>
        </p>
      )}
      {q && hasToken && !list.loading && !list.error && list.items.length === 0 && (
        <p className="mt-6 text-muted">No films or series found. Check the spelling or try fewer words.</p>
      )}
      {list.hasMore && !list.loading && (
        <div className="mt-8 text-center">
          <button type="button" onClick={list.loadMore} className="rounded-full bg-star px-8 py-3 font-bold text-black hover:brightness-110">
            Show more results
          </button>
        </div>
      )}
    </>
  );
};

export default Search;
