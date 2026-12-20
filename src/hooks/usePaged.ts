import { useCallback, useEffect, useRef, useState } from "react";
import { describeError, type Page, type Summary } from "../lib/tmdb";

type State = { items: Summary[]; page: number; totalPages: number; total: number; loading: boolean; error: string };
const EMPTY: State = { items: [], page: 0, totalPages: 0, total: 0, loading: true, error: "" };

/** Loads a list one page at a time. Restarts from page 1 whenever `deps` change. */
export function usePaged(fetchPage: (page: number, signal: AbortSignal) => Promise<Page>, deps: unknown[]) {
  const [state, setState] = useState<State>(EMPTY);
  const fetchRef = useRef(fetchPage);
  fetchRef.current = fetchPage;
  const ctrl = useRef<AbortController>();

  const load = useCallback((page: number, reset: boolean) => {
    ctrl.current?.abort();
    const c = new AbortController();
    ctrl.current = c;
    setState((s) => ({ ...(reset ? EMPTY : s), loading: true, error: "" }));
    fetchRef
      .current(page, c.signal)
      .then((r) => {
        if (c.signal.aborted) return;
        setState((s) => {
          const seen = new Set((reset ? [] : s.items).map((i) => `${i.kind}-${i.id}`));
          const fresh = r.items.filter((i) => !seen.has(`${i.kind}-${i.id}`));
          return {
            items: reset ? fresh : [...s.items, ...fresh],
            page: r.page,
            totalPages: r.totalPages,
            total: r.totalResults,
            loading: false,
            error: "",
          };
        });
      })
      .catch((e) => {
        if (c.signal.aborted) return;
        setState((s) => ({ ...s, loading: false, error: describeError(e) }));
      });
  }, []);

  useEffect(() => {
    load(1, true);
    return () => ctrl.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const hasMore = state.page > 0 && state.page < state.totalPages;
  const loadMore = () => !state.loading && hasMore && load(state.page + 1, false);
  const retry = () => (state.page === 0 ? load(1, true) : load(state.page + 1, false));

  return { ...state, hasMore, loadMore, retry };
}
