import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { classic, isArchiveId } from "../lib/archive";

/** Watch one free, full-length film in the player. */
const Classic = () => {
  const { id = "" } = useParams();
  const valid = isArchiveId(id);
  const { data: film, error, loading, retry } = useAsync(
    (signal) => (valid ? classic(id, signal) : Promise.reject(new Error("bad-link"))),
    [id],
  );

  useEffect(() => {
    window.scrollTo?.(0, 0);
  }, [id]);

  if (!valid) {
    return (
      <div className="mt-12 text-center">
        <h1 className="text-3xl font-extrabold">That link does not look right</h1>
        <Link to="/classics" className="mt-4 inline-block font-semibold text-star underline">See all free films</Link>
      </div>
    );
  }

  return (
    <>
      <p className="mt-6 text-sm">
        <Link to="/classics" className="text-star underline">&lsaquo; All free films</Link>
      </p>

      {loading && <div className="mt-4 aspect-video max-w-4xl animate-pulse rounded-xl bg-surface" aria-busy="true" />}
      {error && !loading && (
        <p role="alert" className="mt-6 text-muted">
          {error}{" "}
          <button type="button" onClick={retry} className="font-semibold text-star underline">Try again</button>
        </p>
      )}

      {film && (
        <>
          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            {film.title} {film.year && <span className="font-normal text-muted">({film.year})</span>}
          </h1>
          <div className="mt-4 aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-black">
            <iframe
              className="h-full w-full"
              src={film.embed}
              title={`Watch ${film.title}`}
              allow="fullscreen"
              allowFullScreen
            />
          </div>
          <h2 className="mt-8 text-2xl font-bold">About this film</h2>
          <p className="mt-2 max-w-3xl text-lg text-cream/90">{film.description || "No description is available for this film."}</p>
          <p className="mt-6 text-sm text-muted">
            Streamed from the Internet Archive.{" "}
            <a href={film.page} target="_blank" rel="noreferrer" className="text-star underline">Open on archive.org</a>
          </p>
        </>
      )}
    </>
  );
};

export default Classic;
