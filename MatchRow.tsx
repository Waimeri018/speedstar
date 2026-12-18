import { useState } from "react";
import { Link } from "react-router-dom";
import type { Match } from "../data/catalogue";

type Props = { match: Match; selected: boolean };

const MatchRow = ({ match: m, selected }: Props) => {
  // Reminders are kept in memory for now. They persist once accounts exist (Step 6).
  const [remind, setRemind] = useState(false);

  return (
    <li
      aria-current={selected ? "true" : undefined}
      className={`flex flex-wrap items-center gap-4 rounded-2xl border bg-surface p-4 ${selected ? "border-star" : "border-line"}`}
    >
      <div className="w-32 shrink-0 text-sm">
        <div className="text-muted">{m.comp}</div>
        <div className={m.live ? "font-bold text-live" : "text-muted"}>
          {m.live ? `Live ${m.minute}\u2019` : m.kickoff}
        </div>
      </div>

      <div className="min-w-[180px] flex-1">
        <div className="flex justify-between font-semibold">
          <span>{m.home}</span>
          <span>{m.live ? m.homeScore : ""}</span>
        </div>
        <div className="flex justify-between font-semibold">
          <span>{m.away}</span>
          <span>{m.live ? m.awayScore : ""}</span>
        </div>
      </div>

      {m.live ? (
        <Link
          to={`/live?match=${m.id}`}
          className="rounded-full bg-star px-5 py-2 text-sm font-bold text-black hover:brightness-110"
        >
          Watch
        </Link>
      ) : (
        <button
          aria-pressed={remind}
          onClick={() => setRemind((r) => !r)}
          className={`rounded-full border px-5 py-2 text-sm font-bold ${remind ? "border-star bg-star text-black" : "border-line hover:bg-ink"}`}
        >
          {remind ? "Reminder set" : "Remind me"}
        </button>
      )}
    </li>
  );
};

export default MatchRow;
