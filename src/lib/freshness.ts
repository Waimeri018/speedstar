// Remembers when the Home page last received fresh data, so the "Live" bar can show it.
let last = 0;
const listeners = new Set<() => void>();

export const markUpdated = () => {
  last = Date.now();
  listeners.forEach((l) => l());
};
export const lastUpdated = () => last;
export const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const REFRESH_EVENT = "speedstar:refresh";
/** Ask every auto-refreshing row to reload right now. */
export const requestRefresh = () => window.dispatchEvent(new Event(REFRESH_EVENT));
