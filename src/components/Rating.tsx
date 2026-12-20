type Props = { value: number; votes?: number };

/** Audience rating out of 10, from TMDB user votes. */
const Rating = ({ value, votes }: Props) =>
  votes === 0 || value <= 0 ? (
    <span className="text-muted">Not rated yet</span>
  ) : (
    <span className="inline-flex items-center gap-1.5 font-bold text-star">
      <span aria-hidden="true">&#9733;</span>
      {value.toFixed(1)}
      <span className="sr-only"> out of 10</span>
      {votes !== undefined && <span className="font-normal text-muted">({votes.toLocaleString()} votes)</span>}
    </span>
  );

export default Rating;
