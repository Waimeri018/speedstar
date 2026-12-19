import { useMemo, useState } from "react";
import { titles, type Kind } from "../data/catalogue";
import Chip from "../components/Chip";
import TitleCard from "../components/TitleCard";
import TitleModal from "../components/TitleModal";

type Props = { kind: Kind; heading: string; blurb: string; noun: [string, string] };

const ALL = "All genres";

/** Shared page for browsing films or series by genre. */
const Browse = ({ kind, heading, blurb, noun }: Props) => {
  const [genre, setGenre] = useState(ALL);

  const items = useMemo(() => titles.filter((t) => t.kind === kind), [kind]);
  const genres = useMemo(
    () => [ALL, ...Array.from(new Set(items.flatMap((t) => t.genres))).sort()],
    [items],
  );
  const visible = items.filter((t) => genre === ALL || t.genres.includes(genre));

  return (
    <>
      <h1 className="mt-8 text-4xl font-extrabold">{heading}</h1>
      <p className="mt-1 text-muted">{blurb}</p>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
        {genres.map((g) => (
          <Chip key={g} active={genre === g} onClick={() => setGenre(g)}>
            {g}
          </Chip>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? noun[0] : noun[1]}
      </p>

      {visible.length ? (
        <div className="mt-3 flex flex-wrap gap-4">
          {visible.map((t) => (
            <TitleCard key={t.id} title={t} />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-muted">Nothing in this genre yet.</p>
      )}

      <TitleModal />
    </>
  );
};

export default Browse;
