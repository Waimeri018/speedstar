import { useState } from "react";
import { Link } from "react-router-dom";
import type { ArchiveFilm } from "../lib/archive";

/** Cover for a free, full-length film from the Internet Archive. */
const ClassicTile = ({ film, priority = false }: { film: ArchiveFilm; priority?: boolean }) => {
  const [broken, setBroken] = useState(false);
  return (
    <Link to={`/classics/${film.id}`} className="group block w-full">
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-surface shadow-lg shadow-black/40 ring-1 ring-white/10 transition duration-300 group-hover:-translate-y-1 group-hover:ring-2 group-hover:ring-star motion-reduce:transition-none">
        {!broken ? (
          <img
            src={film.poster}
            alt=""
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            onError={() => setBroken(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-end bg-gradient-to-br from-line to-surface p-3 font-display text-lg font-extrabold leading-tight">
            {film.title}
          </div>
        )}
        <span className="absolute left-2 top-2 rounded-md bg-emerald-500 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-black">
          Free film
        </span>
      </div>
      <p className="mt-2 line-clamp-2 text-sm font-semibold leading-snug">{film.title}</p>
      <p className="text-[13px] text-muted">{film.year || "Year unknown"}</p>
    </Link>
  );
};

export default ClassicTile;
