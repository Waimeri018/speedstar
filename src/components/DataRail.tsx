import { useEffect, useRef, useState } from "react";
import { useAsync } from "../hooks/useAsync";
import { REFRESH_SECONDS } from "../lib/config";
import type { Summary } from "../lib/tmdb";
import Rail from "./Rail";
import Tile from "./Tile";

type Props = { title: string; load: (signal: AbortSignal) => Promise<Summary[]>; to?: string; subtitle?: string; eager?: boolean };

const cardWidth = "w-40 shrink-0 snap-start sm:w-44 lg:w-52";

const LoadedRail = ({ title, load, to, subtitle, eager }: Props) => {
  const { data, error, loading, retry } = useAsync(load, [], REFRESH_SECONDS);

  if (!loading && !error && !data?.length) return null;

  return (
    <Rail title={title} to={to} subtitle={subtitle}>
      {loading &&
        Array.from({ length: 8 }, (_, i) => (
          <div key={i} className={cardWidth} aria-hidden="true">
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
      {data?.map((t, i) => (
        <div key={`${t.kind}-${t.id}`} className={cardWidth}>
          <Tile item={t} priority={!!eager && i < 6} />
        </div>
      ))}
    </Rail>
  );
};

/** A scrolling row. It starts loading when it is close to the screen, so the page opens fast. */
const DataRail = (props: Props) => {
  const [near, setNear] = useState(!!props.eager);
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (near) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const el = holder.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  return near ? <LoadedRail {...props} /> : <div ref={holder} className="mt-8 h-72" aria-hidden="true" />;
};

export default DataRail;
