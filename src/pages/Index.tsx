import { useMemo } from "react";
import { matches } from "../data/catalogue";
import ClassicsRail from "../components/ClassicsRail";
import DataRail from "../components/DataRail";
import LiveBar from "../components/LiveBar";
import MatchCard from "../components/MatchCard";
import Rail from "../components/Rail";
import SetupNotice from "../components/SetupNotice";
import TmdbHero from "../components/TmdbHero";
import { getRecent } from "../lib/recent";
import { discover, guessRegion, listing, recommendations, regionName, trending } from "../lib/tmdb";

const live = matches.filter((m) => m.live);
const upcoming = matches.filter((m) => !m.live);

const Index = () => {
  const last = useMemo(() => getRecent()[0], []);
  const region = useMemo(() => guessRegion() || "US", []);

  return (
    <>
      <TmdbHero />
      <SetupNotice />

      <div className="relative z-[2] -mt-16">
        <LiveBar />

        {last && (
          <DataRail
            eager
            key={`${last.kind}-${last.id}`}
            title={`Because you viewed ${last.title}`}
            load={(s) => recommendations(last.kind, last.id, s)}
          />
        )}

        <DataRail eager title="Trending films today" to="/movies" load={(s) => trending("movie", s)} />
        <DataRail eager title="Trending series today" to="/series" load={(s) => trending("tv", s)} />
        <DataRail title="Now in cinemas" subtitle="Playing on the big screen this week" to="/movies" load={(s) => listing("movie/now_playing", region, s)} />
        <DataRail title="Airing on TV today" to="/series" load={(s) => listing("tv/airing_today", undefined, s)} />
        <DataRail
          title={`Free to watch in ${regionName(region)}`}
          subtitle="Films you can watch at no cost, free or with ads"
          to={`/movies?free=${region}`}
          load={(s) => discover("movie", { freeIn: region }, s).then((p) => p.items)}
        />
        <ClassicsRail />
        <DataRail title="Coming soon" subtitle="Upcoming releases" load={(s) => listing("movie/upcoming", region, s)} />

        <Rail title="Live football now" to="/live">
          {live.map((m) => <MatchCard key={m.id} match={m} />)}
        </Rail>

        <DataRail title="Popular films right now" to="/movies" load={(s) => listing("movie/popular", undefined, s)} />
        <DataRail title="Popular series right now" to="/series" load={(s) => listing("tv/popular", undefined, s)} />
        <DataRail title="Highest-rated films" to="/movies?sort=top" load={(s) => discover("movie", { sort: "top" }, s).then((p) => p.items)} />
        <DataRail title="Highest-rated series" to="/series?sort=top" load={(s) => discover("tv", { sort: "top" }, s).then((p) => p.items)} />
        <DataRail title="Action and adventure films" to="/movies?genre=28" load={(s) => discover("movie", { genre: "28" }, s).then((p) => p.items)} />
        <DataRail title="Comedies to lift your mood" to="/movies?genre=35" load={(s) => discover("movie", { genre: "35" }, s).then((p) => p.items)} />
        <DataRail title="Crime series" to="/series?genre=80" load={(s) => discover("tv", { genre: "80" }, s).then((p) => p.items)} />
        <DataRail title="Made in Africa" load={(s) => discover("movie", { country: "NG|KE|ZA|GH|EG|TZ|UG|MA|SN" }, s).then((p) => p.items)} />
        <DataRail title="Bollywood and Indian cinema" to="/movies?country=IN" load={(s) => discover("movie", { country: "IN" }, s).then((p) => p.items)} />
        <DataRail title="Korean and Japanese series" load={(s) => discover("tv", { country: "KR|JP" }, s).then((p) => p.items)} />
        <DataRail title="Latin American stories" load={(s) => discover("movie", { country: "MX|BR|AR|CO|CL" }, s).then((p) => p.items)} />

        <Rail title="Kick-offs coming up" to="/live">
          {upcoming.map((m) => <MatchCard key={m.id} match={m} />)}
        </Rail>

        <DataRail title="Documentaries" to="/movies?genre=99" load={(s) => discover("movie", { genre: "99" }, s).then((p) => p.items)} />
      </div>
    </>
  );
};

export default Index;
