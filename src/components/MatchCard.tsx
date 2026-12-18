import { Link } from "react-router-dom";
import type { Match } from "../data/catalogue";

const MatchCard = ({ match: m }: { match: Match }) => (
  <Link
    to={`/live?match=${m.id}`}
    className="w-64 shrink-0 snap-start rounded-2xl border border-line bg-surface p-3.5 hover:border-star"
  >
    <small className="text-muted">{m.comp}</small>
    <div className="my-1 flex justify-between font-semibold">
      <span>{m.home}</span>
      <span>{m.live ? m.homeScore : ""}</span>
    </div>
    <div className="my-1 flex justify-between font-semibold">
      <span>{m.away}</span>
      <span>{m.live ? m.awayScore : ""}</span>
    </div>
    <div className={`mt-1.5 text-sm ${m.live ? "font-bold text-live" : "text-muted"}`}>
      {m.live ? `Live ${m.minute}\u2019` : m.kickoff}
    </div>
  </Link>
);

export default MatchCard;
