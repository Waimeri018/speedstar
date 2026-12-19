import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { featured, isNew, lengthLabel } from "../data/catalogue";
import TitleArt from "./TitleArt";

/** Full-bleed banner that rotates through the featured titles. */
const Hero = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = featured[index];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % featured.length), 9000);
    return () => clearTimeout(id);
  }, [index, paused]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured titles"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative -mx-4 -mt-[73px] flex min-h-[78vh] items-end overflow-hidden sm:-mx-8 lg:-mx-14"
    >
      {featured.map((f, i) => (
        <TitleArt
          key={f.id}
          title={f}
          showName={false}
          className={`!absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />

      <div key={t.id} className="relative z-[1] max-w-2xl animate-rise px-4 pb-20 pt-36 sm:px-8 lg:px-14 motion-reduce:animate-none">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-star">
          <span className="font-display text-lg tracking-normal">S</span>
          {t.kind === "movie" ? "Film" : "Series"}
          {isNew(t) && <span className="ml-1 rounded bg-live px-2 py-0.5 text-[11px] tracking-wide text-white">New</span>}
        </div>
        <h1 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight drop-shadow-lg sm:text-7xl lg:text-8xl">
          {t.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <span className="font-bold text-emerald-400">{t.match}% match</span>
          <span>{t.year}</span>
          <span className="rounded border border-white/40 px-1.5 text-xs">{t.rating}</span>
          <span>{lengthLabel(t)}</span>
          <span className="text-muted">{t.genres.join(" \u2022 ")}</span>
        </div>
        <p className="mt-4 max-w-xl text-base text-cream/90 sm:text-lg">{t.synopsis}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={`/watch/${t.id}`}
            className="inline-flex items-center gap-2 rounded-md bg-cream px-7 py-3 font-bold text-ink hover:bg-cream/80"
          >
            <span aria-hidden="true">&#9654;</span> Play
          </Link>
          <Link
            to={{ search: `?title=${t.id}` }}
            className="inline-flex items-center gap-2 rounded-md bg-white/20 px-7 py-3 font-bold backdrop-blur hover:bg-white/30"
          >
            <span aria-hidden="true" className="grid h-5 w-5 place-items-center rounded-full border-2 border-current text-xs">i</span>
            More info
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 right-4 z-[1] flex gap-2 sm:right-8 lg:right-14" role="group" aria-label="Choose featured title">
        {featured.map((f, i) => (
          <button
            key={f.id}
            type="button"
            aria-label={`Show ${f.title}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-star" : "w-4 bg-white/40 hover:bg-white/70"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
