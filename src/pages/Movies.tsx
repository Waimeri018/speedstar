import { useMemo, useState } from "react";
import { movies } from "../data/catalogue";
import Chip from "../components/Chip";
import PosterCard from "../components/PosterCard";

const ALL = "All genres";

const Movies = () => {
  const [genre, setGenre] = useState(ALL);

  const genres = useMemo(() => [ALL, ...Array.from(new Set(movies.map((m) => m.genre)))], []);
  const visible = movies.filter((m) => genre === ALL || m.genre === genre);

  return (
    <>
      <h1 className="mt-8 text-4xl font-extrabold">Movies</h1>
      <p className="mt-1 text-muted">Pick a genre, then choose a film to watch.</p>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
        {genres.map((g) => (
          <Chip key={g} active={genre === g} onClick={() => setGenre(g)}>
            {g}
          </Chip>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "movie" : "movies"}
      </p>

      {visible.length ? (
        <div className="mt-3 flex flex-wrap gap-5">
          {visible.map((m) => (
            <PosterCard key={m.id} id={m.id} title={m.title} hue={m.hue} meta={`${m.genre} \u00b7 ${m.year} \u00b7 ${m.length}`} />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-muted">No movies in this genre yet.</p>
      )}
    </>
  );
};

export default Movies;
