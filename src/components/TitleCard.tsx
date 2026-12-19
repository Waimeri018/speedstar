import { Link } from "react-router-dom";
import { isNew, lengthLabel, type Title } from "../data/catalogue";
import TitleArt from "./TitleArt";

/** Landscape card for rails. Opens the details panel for the title. */
const TitleCard = ({ title: t }: { title: Title }) => (
  <Link
    to={{ search: `?title=${t.id}` }}
    aria-label={`${t.title}, ${t.kind === "movie" ? "movie" : "series"}, ${t.year}. More info`}
    className="group/card relative w-60 shrink-0 snap-start rounded-lg sm:w-64 lg:w-72"
  >
    <div className="relative overflow-hidden rounded-lg ring-1 ring-white/5 transition duration-300 group-hover/card:scale-[1.04] group-hover/card:ring-star/70 group-focus-visible/card:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/card:scale-100">
      <TitleArt title={t} className="aspect-video" />
      {isNew(t) && (
        <span className="absolute left-0 top-2 rounded-r bg-live px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
          New
        </span>
      )}
      <span className="absolute right-2 top-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cream/90">
        {t.kind === "movie" ? "Film" : "Series"}
      </span>
      {/* Details slide up on hover or keyboard focus. */}
      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/95 px-3 pb-2.5 pt-2 transition-transform duration-300 group-hover/card:translate-y-0 group-focus-visible/card:translate-y-0 motion-reduce:transition-none">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-emerald-400">{t.match}% match</span>
          <span className="rounded border border-white/40 px-1 text-[10px]">{t.rating}</span>
          <span className="text-muted">{lengthLabel(t)}</span>
        </div>
        <div className="mt-1 truncate text-xs text-cream/80">{t.genres.join(" \u2022 ")}</div>
      </div>
    </div>
  </Link>
);

export default TitleCard;
