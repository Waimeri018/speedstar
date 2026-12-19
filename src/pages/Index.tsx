import { byGenre, matches, movies, newArrivals, recommended, series, topTen } from "../data/catalogue";
import Hero from "../components/Hero";
import MatchCard from "../components/MatchCard";
import Rail from "../components/Rail";
import TitleCard from "../components/TitleCard";
import TitleModal from "../components/TitleModal";
import TopTenCard from "../components/TopTenCard";

const live = matches.filter((m) => m.live);
const upcoming = matches.filter((m) => !m.live);

const Index = () => (
  <>
    <Hero />

    <div className="relative z-[2] -mt-16">
      <Rail title="New on Speedstar">
        {newArrivals.map((t) => <TitleCard key={t.id} title={t} />)}
      </Rail>

      <Rail title="Top 10 on Speedstar today">
        {topTen.map((t, i) => <TopTenCard key={t.id} title={t} rank={i + 1} />)}
      </Rail>

      <Rail title="Recommended for you" subtitle="Picked from the films and series you watch most">
        {recommended.map((t) => <TitleCard key={t.id} title={t} />)}
      </Rail>

      <Rail title="Live football now" to="/live">
        {live.map((m) => <MatchCard key={m.id} match={m} />)}
      </Rail>

      <Rail title="Popular films" to="/movies">
        {movies.map((t) => <TitleCard key={t.id} title={t} />)}
      </Rail>

      <Rail title="Binge-worthy series" to="/series">
        {series.map((t) => <TitleCard key={t.id} title={t} />)}
      </Rail>

      <Rail title="Thrillers and crime">
        {byGenre("Thriller", "Crime", "Mystery").map((t) => <TitleCard key={t.id} title={t} />)}
      </Rail>

      <Rail title="Action and adventure">
        {byGenre("Action", "Adventure", "Sci-fi").map((t) => <TitleCard key={t.id} title={t} />)}
      </Rail>

      <Rail title="Comedies to lift your mood">
        {byGenre("Comedy", "Family").map((t) => <TitleCard key={t.id} title={t} />)}
      </Rail>

      <Rail title="Dramas and love stories">
        {byGenre("Drama", "Romance", "Music").map((t) => <TitleCard key={t.id} title={t} />)}
      </Rail>

      <Rail title="Kick-offs coming up" to="/live">
        {upcoming.map((m) => <MatchCard key={m.id} match={m} />)}
      </Rail>

      <Rail title="Documentaries and sport">
        {byGenre("Documentary", "Sports").map((t) => <TitleCard key={t.id} title={t} />)}
      </Rail>
    </div>

    <TitleModal />
  </>
);

export default Index;
