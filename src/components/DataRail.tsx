import { useAsync } from "../hooks/useAsync";
import { REFRESH_SECONDS } from "../lib/config";
import type { Summary } from "../lib/tmdb";
import Rail from "./Rail";
import Tile from "./Tile";

type Props = { title: string; load: (signal: AbortSignal) => Promise<Summary[]>; to?: string; subtitle?: string };

/** A scrolling row that loads its own titles, with a loading state and retry. */
const DataRail = ({ title, load, to, subtitle }: Props) => {
  const { data, error, loading, retry } = useAsync(load, [], REFRESH_SECONDS);

  if (!loading && !error && !data?.length) return null;

  return (
    <Rail title={title} to={to} subtitle={subtitle}>
      {loading &&
        Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="w-36 shrink-0 sm:w-40" aria-hidden="true">
            <div className="aspect-[2/3] animate-pulse rounded-xl bg-surface" />
          </div>
        ))}
      {error && (
        <p className="py-6 text-sm text-muted">
          {error}{" "}
          <button type="button" onClick={retry} className="font-semibold text-star underline">
            Try again
          </button>
        </p>
      )}
      {data?.map((t) => (
        <div key={`${t.kind}-${t.id}`} className="w-36 shrink-0 snap-start sm:w-40">
          <Tile item={t} />
        </div>
      ))}
    </Rail>
  );
};

export default DataRail;
