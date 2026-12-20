import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { REFRESH_SECONDS } from "../lib/config";
import { img, trendingAll } from "../lib/tmdb";
import Rating from "./Rating";

/** Full-width banner that rotates through this week's trending titles. */
const TmdbHero = () => {
  const { data } = useAsync((s) => trendingAll(s).then((l) => l.filter((t) => t.backdrop).slice(0, 5)), [], REFRESH_SECONDS);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = data?.length ?? 0;

  useEffect(() => {
    if (paused || count < 2 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), 8000);
    return () => clearTimeout(id);
  }, [index, paused, count]);

  if (!data?.length) return <div className="h-24" aria-hidden="true" />;
  const t = data[index % data.length];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Trending this week"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative -mx-4 -mt-[73px] flex min-h-[72vh] items-end overflow-hidden sm:-mx-8 lg:-mx-14"
    >
      {data.map((d, i) => (
        <img
          key={`${d.kind}-${d.id}`}
          src={img(d.backdrop as string, "w1280")}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />

      <div key={`${t.kind}-${t.id}`} className="relative z-[1] max-w-2xl animate-rise px-4 pb-20 pt-36 sm:px-8 lg:px-14 motion-reduce:animate-none">
        <div className="text-sm font-bold uppercase tracking-[0.2em] text-star">
          Trending this week &middot; {t.kind === "movie" ? "Film" : "Series"}
        </div>
        <h1 className="mt-2 font-display text-4xl font-extrabold leading-[0.95] tracking-tight drop-shadow-lg sm:text-6xl lg:text-7xl">
          {t.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <Rating value={t.rating} votes={t.votes} />
          {t.year && <span>{t.year}</span>}
        </div>
        <p className="mt-4 line-clamp-3 max-w-xl text-base text-cream/90 sm:text-lg">{t.overview}</p>
        <div className="mt-6">
          <Link
            to={`/title/${t.kind}/${t.id}`}
            className="inline-flex items-center gap-2 rounded-md bg-cream px-7 py-3 font-bold text-ink hover:bg-cream/80"
          >
            More info
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 right-4 z-[1] flex gap-2 sm:right-8 lg:right-14" role="group" aria-label="Choose featured title">
        {data.map((d, i) => (
          <button
            key={`${d.kind}-${d.id}`}
            type="button"
            aria-label={`Show ${d.title}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-star" : "w-4 bg-white/40 hover:bg-white/70"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default TmdbHero;
