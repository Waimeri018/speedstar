import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { matches, movies, series } from "../data/catalogue";
import MatchCard from "../components/MatchCard";
import PosterCard from "../components/PosterCard";
import Rail from "../components/Rail";

const featured = matches[0];

const Index = () => {
  // Demo only: advance the match minute so the page feels live.
  const [minute, setMinute] = useState(featured.minute ?? 0);
  useEffect(() => {
    const t = setInterval(() => setMinute((m) => Math.min(90, m + 1)), 20000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <section
        aria-label="Featured live match"
        className="mt-7 rounded-3xl border border-line bg-gradient-to-br from-[#2b1f4f] via-[#14264f] to-[#0e3a3a] p-6 text-center sm:p-11"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-live px-3 py-0.5 text-sm font-bold text-white">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white motion-reduce:animate-none" />
          LIVE {minute}&rsquo;
        </span>

        <div className="my-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="font-display text-xl font-extrabold sm:text-4xl">{featured.home}</div>
          <div className="font-display text-6xl font-extrabold leading-none tracking-tighter sm:text-8xl lg:text-[120px]">
            {featured.homeScore}&ndash;{featured.awayScore}
          </div>
          <div className="font-display text-xl font-extrabold sm:text-4xl">{featured.away}</div>
        </div>

        <p className="mb-5 text-[#c9cbe8]">{featured.comp}</p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link to={`/live?match=${featured.id}`} className="rounded-full bg-star px-6 py-3 font-bold text-black hover:brightness-110">
            Watch live
          </Link>
          <Link to="/live" className="rounded-full border border-line px-6 py-3 font-bold hover:bg-surface">
            All matches
          </Link>
        </div>
      </section>

      <Rail title="Live now" to="/live">
        {matches.filter((m) => m.live).map((m) => <MatchCard key={m.id} match={m} />)}
      </Rail>
      <Rail title="Coming up" to="/live">
        {matches.filter((m) => !m.live).map((m) => <MatchCard key={m.id} match={m} />)}
      </Rail>
      <Rail title="Movies" to="/movies">
        {movies.map((t) => (
          <PosterCard key={t.id} id={t.id} title={t.title} hue={t.hue} meta={`${t.genre} \u00b7 ${t.year} \u00b7 ${t.length}`} />
        ))}
      </Rail>
      <Rail title="Series" to="/series">
        {series.map((t) => (
          <PosterCard key={t.id} id={t.id} title={t.title} hue={t.hue} meta={`${t.genre} \u00b7 ${t.seasons} ${t.seasons === 1 ? "season" : "seasons"}`} />
        ))}
      </Rail>
    </>
  );
};

export default Index;
