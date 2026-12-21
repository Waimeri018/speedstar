import { useCallback, useEffect, useRef, useState } from "react";
import { markUpdated, REFRESH_EVENT } from "../lib/freshness";
import { describeError } from "../lib/tmdb";

/**
 * Run an async loader when the page opens (and whenever `deps` change).
 * Pass `refreshSeconds` to quietly reload in the background while the tab is visible,
 * and whenever the "Refresh now" button is pressed.
 * A failed background refresh keeps showing the data already on screen.
 */
export function useAsync<T>(load: (signal: AbortSignal) => Promise<T>, deps: unknown[], refreshSeconds = 0) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);
  const loadRef = useRef(load);
  loadRef.current = load;
  const loadedAt = useRef(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setData(undefined); // never show the previous title's data while the next one loads
    setLoading(true);
    setError("");
    loadRef
      .current(ctrl.signal)
      .then((d) => {
        if (ctrl.signal.aborted) return;
        loadedAt.current = Date.now();
        if (refreshSeconds) markUpdated();
        setData(d);
        setLoading(false);
      })
      .catch((e) => {
        if (ctrl.signal.aborted) return;
        setError(describeError(e));
        setLoading(false);
      });
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  useEffect(() => {
    if (!refreshSeconds) return;
    const everyMs = Math.max(refreshSeconds, 15) * 1000;
    let ctrl: AbortController | undefined;

    const refresh = (force = false) => {
      if (!force && document.visibilityState !== "visible") return;
      ctrl?.abort();
      const c = new AbortController();
      ctrl = c;
      loadRef
        .current(c.signal)
        .then((d) => {
          if (c.signal.aborted) return;
          loadedAt.current = Date.now();
          markUpdated();
          setData(d);
        })
        .catch(() => {
          // Keep showing what is already on screen.
        });
    };
    // Coming back to the tab (or the network) refreshes straight away if the data is stale.
    const onWake = () => {
      if (loadedAt.current && Date.now() - loadedAt.current >= everyMs) refresh();
    };
    const onManual = () => refresh(true);

    const id = setInterval(() => refresh(), everyMs);
    document.addEventListener("visibilitychange", onWake);
    window.addEventListener("online", onWake);
    window.addEventListener(REFRESH_EVENT, onManual);
    return () => {
      clearInterval(id);
      ctrl?.abort();
      document.removeEventListener("visibilitychange", onWake);
      window.removeEventListener("online", onWake);
      window.removeEventListener(REFRESH_EVENT, onManual);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshSeconds, ...deps]);

  const retry = useCallback(() => setTick((t) => t + 1), []);
  return { data, error, loading, retry };
}
