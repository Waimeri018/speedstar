import { Link } from "react-router-dom";

type Props = { id: string; title: string; hue: number; meta: string };

const PosterCard = ({ id, title, hue, meta }: Props) => (
  <Link to={`/watch/${id}`} className="group w-40 shrink-0 snap-start">
    <div
      className="flex aspect-[2/3] items-end rounded-xl p-3 font-display text-lg font-extrabold leading-tight text-white transition-transform group-hover:-translate-y-1 motion-reduce:transition-none"
      style={{ background: `linear-gradient(160deg, hsl(${hue} 70% 42%), hsl(${(hue + 50) % 360} 60% 18%))` }}
    >
      {title}
    </div>
    <p className="mt-1.5 text-[13px] text-muted">{meta}</p>
  </Link>
);

export default PosterCard;
