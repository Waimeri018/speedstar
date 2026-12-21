import { useState } from "react";
import { searchCompanies, type Company } from "../lib/tmdb";

type Props = { selectedName: string; onPick: (id: string, name: string) => void; onClear: () => void };

/** Find a studio or production company by name, then browse everything it has made. */
const CompanyFilter = ({ selectedName, onPick, onClear }: Props) => {
  const [text, setText] = useState("");
  const [found, setFound] = useState<Company[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const find = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setBusy(true);
    setFailed(false);
    try {
      setFound(await searchCompanies(text.trim()));
    } catch {
      setFound(null);
      setFailed(true);
    }
    setBusy(false);
  };

  if (selectedName) {
    return (
      <div className="text-sm text-muted">
        Studio
        <div className="mt-1 flex items-center gap-2">
          <span className="rounded-lg border border-star bg-surface px-3 py-2 text-cream">{selectedName}</span>
          <button type="button" onClick={onClear} className="font-semibold text-star underline">
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="text-sm text-muted">
      <form role="search" onSubmit={find}>
        <label htmlFor="company-q">Studio or production company</label>
        <div className="mt-1 flex">
          <input
            id="company-q"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="For example Nollywood, Pixar"
            className="w-full min-w-0 rounded-l-lg border border-line bg-surface px-3 py-2 text-sm text-cream placeholder:text-muted"
          />
          <button type="submit" disabled={busy} className="rounded-r-lg bg-star px-3 py-2 text-sm font-bold text-black disabled:opacity-60">
            {busy ? "..." : "Find"}
          </button>
        </div>
      </form>
      {failed && <p className="mt-1">Could not search studios right now.</p>}
      {found && found.length === 0 && <p className="mt-1">No studio found with that name.</p>}
      {found && found.length > 0 && (
        <ul className="mt-1 max-h-48 overflow-y-auto rounded-lg border border-line bg-surface">
          {found.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onPick(String(c.id), c.name)}
                className="block w-full px-3 py-2 text-left text-cream hover:bg-line"
              >
                {c.name} {c.country && <span className="text-muted">({c.country})</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CompanyFilter;
