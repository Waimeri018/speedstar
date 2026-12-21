import { useState } from "react";
import { Link } from "react-router-dom";
import { img, type Summary } from "../lib/tmdb";

type Props = { item: Summary; showKind?: boolean; priority?: boolean };

/** Poster with rating badge, title and year. Opens the title's page. */
const Tile = ({ item, showKind = false, priority = false }: Props) => {
  const [broken, setBroken] = useState(false);

  return (
    <Link to={`/title/${item.kind}/${item.id}`} className="group block w-full">
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-surface shadow-lg shadow-black/40 ring-1 ring-white/10 transition duration-300 group-hover:-translate-y-1 group-hover:ring-2 group-hover:ring-star motion-reduce:transition-none">
        {item.poster && !broken ? (
          <img
            src={img(item.poster, "w500")}
            srcSet={`${img(item.poster, "w342")} 342w, ${img(item.poster, "w500")} 500w, ${img(item.poster, "w780")} 780w`}
            sizes="(min-width: 1024px) 208px, (min-width: 640px) 176px, 160px"
            alt=""
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            onError={() => setBroken(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full flex-col justify-end bg-gradient-to-br from-line to-surface p-3">
            <span className="font-display text-lg font-extrabold leading-tight">{item.title}</span>
            {item.year && <span className="mt-1 text-xs text-muted">{item.year}</span>}
          </div>
        )}
        {item.votes > 0 && (
          <span className="absolute left-2 top-2 rounded-md bg-black/80 px-1.5 py-0.5 text-xs font-bold text-star">
            <span aria-hidden="true">&#9733; </span>
            {item.rating.toFixed(1)}
            <span className="sr-only"> out of 10</span>
          </span>
        )}
        {showKind && (
          <span className="absolute right-2 top-2 rounded-md bg-black/80 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-cream/90">
            {item.kind === "movie" ? "Film" : "Series"}
          </span>
        )}
      </div>
      <p className="mt-2 line-clamp-2 text-sm font-semibold leading-snug">{item.title}</p>
      <p className="text-[13px] text-muted">{item.year || "Year unknown"}</p>
    </Link>
  );
};

export default Tile;
