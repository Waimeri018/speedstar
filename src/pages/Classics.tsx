import { useState } from "react";
import { usePaged } from "../hooks/usePaged";
import { classics } from "../lib/archive";
import ClassicTile from "../components/ClassicTile";

/** Free, full-length films from the Internet Archive. */
const Classics = () => {
  const [text, setText] = useState("");
  const [q, setQ] = useState("");
  const list = usePaged((page, signal) => classics(q, page, signal), [q], (f) => f.id);

  return (
    <>
      <h1 className="mt-8 text-4xl font-extrabold">Free full-length films</h1>
      <p className="mt-1 max-w-2xl text-muted">
        Whole films you can watch right now at no cost, from the Internet Archive&rsquo;s Feature Films collection.
        Mostly classics and public-domain titles. Picture and sound quality varies.
      </p>

      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          setQ(text.trim());
        }}
        className="mt-6 flex max-w-xl"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Search free films"
          placeholder="Search free films by title"
          className="w-full rounded-l-full border border-line bg-surface px-4 py-2.5 text-cream placeholder:text-muted"
        />
        <button type="submit" className="rounded-r-full bg-star px-6 py-2.5 font-bold text-black">Search</button>
      </form>

      {!list.loading && !list.error && (
        <p className="mt-6 text-sm text-muted" aria-live="polite">
          {list.total.toLocaleString()} {list.total === 1 ? "film" : "films"} {q ? `matching \u201c${q}\u201d` : "available"}
        </p>
      )}

      <div className="mt-3 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {list.items.map((f, i) => (
          <ClassicTile key={f.id} film={f} priority={i < 6} />
        ))}
        {list.loading &&
          Array.from({ length: list.items.length ? 6 : 12 }, (_, i) => (
            <div key={`sk${i}`} className="aspect-[2/3] animate-pulse rounded-xl bg-surface" aria-hidden="true" />
          ))}
      </div>

      {list.error && (
        <p role="alert" className="mt-6 text-muted">
          {list.error}{" "}
          <button type="button" onClick={list.retry} className="font-semibold text-star underline">Try again</button>
        </p>
      )}
      {!list.loading && !list.error && list.items.length === 0 && (
        <p className="mt-6 text-muted">No free films found. Check the spelling or try fewer words.</p>
      )}
      {list.hasMore && !list.loading && (
        <div className="mt-8 text-center">
          <button type="button" onClick={list.loadMore} className="rounded-full bg-star px-8 py-3 font-bold text-black hover:brightness-110">
            Show more films
          </button>
        </div>
      )}
    </>
  );
};

export default Classics;
