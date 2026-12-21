import { useEffect, useState, useSyncExternalStore } from "react";
import { REFRESH_SECONDS } from "../lib/config";
import { lastUpdated, requestRefresh, subscribe } from "../lib/freshness";

/** Shows that the page is live: when it last updated, a countdown to the next update, and a Refresh button. */
const LiveBar = () => {
  const last = useSyncExternalStore(subscribe, lastUpdated);
  const [now, setNow] = useState(() => Date.now());
  const every = Math.max(REFRESH_SECONDS, 15);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => setNow(Date.now()), [last]);

  const elapsed = Math.max(0, Math.floor((now - last) / 1000));
  const left = last ? Math.max(0, every - elapsed) : every;

  return (
    <div className="relative z-[3] mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
      <span className="inline-flex items-center gap-2 font-bold text-cream">
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-live" />
        </span>
        Live
      </span>
      <span>{last ? `Updated ${new Date(last).toLocaleTimeString()}` : "Loading the latest data\u2026"}</span>
      {last > 0 && <span>Next update in {left}s</span>}
      <button type="button" onClick={requestRefresh} className="font-semibold text-star underline">
        Refresh now
      </button>
    </div>
  );
};

export default LiveBar;
