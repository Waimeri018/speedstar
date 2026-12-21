import { useAsync } from "../hooks/useAsync";
import { classics } from "../lib/archive";
import ClassicTile from "./ClassicTile";
import Rail from "./Rail";

/** A row of free, full-length films from the Internet Archive. */
const ClassicsRail = () => {
  const { data, error, loading, retry } = useAsync((s) => classics("", 1, s).then((p) => p.items), []);
  if (!loading && !error && !data?.length) return null;
  return (
    <Rail title="Free full-length films" to="/classics" subtitle="Watch whole classics right here, at no cost">
      {loading &&
        Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="w-40 shrink-0 sm:w-44 lg:w-52" aria-hidden="true">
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
      {data?.map((f) => (
        <div key={f.id} className="w-40 shrink-0 snap-start sm:w-44 lg:w-52">
          <ClassicTile film={f} />
        </div>
      ))}
    </Rail>
  );
};

export default ClassicsRail;
