import { Link } from "react-router-dom";
import { img, type Summary } from "../lib/tmdb";

type Props = { item: Summary; showKind?: boolean };

/** Poster with rating badge, title and year. Opens the title's page. */
const Tile = ({ item, showKind = false }: Props) => (
  <Link to={`/title/${item.kind}/${item.id}`} className="group block w-full">
    <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-surface ring-1 ring-white/5 transition duration-300 group-hover:-translate-y-1 group-hover:ring-star/70 motion-reduce:transition-none">
      {item.poster ? (
        <img src={img(item.poster, "w342")} alt="" loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full items-end bg-gradient-to-br from-line to-surface p-3 font-display text-lg font-extrabold leading-tight">
          {item.title}
        </div>
      )}
      {item.votes > 0 && (
        <span className="absolute left-2 top-2 rounded bg-black/75 px-1.5 py-0.5 text-xs font-bold text-star">
          <span aria-hidden="true">&#9733; </span>
          {item.rating.toFixed(1)}
          <span className="sr-only"> out of 10</span>
        </span>
      )}
      {showKind && (
        <span className="absolute right-2 top-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-cream/90">
          {item.kind === "movie" ? "Film" : "Series"}
        </span>
      )}
    </div>
    <p className="mt-1.5 line-clamp-1 text-sm font-semibold">{item.title}</p>
    <p className="text-[13px] text-muted">{item.year || "Year unknown"}</p>
  </Link>
);

export default Tile;
