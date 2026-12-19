import { Link } from "react-router-dom";
import type { Title } from "../data/catalogue";
import TitleArt from "./TitleArt";

/** Ranked card: a big outlined number next to a portrait poster. */
const TopTenCard = ({ title: t, rank }: { title: Title; rank: number }) => (
  <Link
    to={{ search: `?title=${t.id}` }}
    aria-label={`Number ${rank}: ${t.title}. More info`}
    className="group/card flex shrink-0 snap-start items-end"
  >
    <span
      aria-hidden="true"
      className="-mr-5 select-none font-display text-[150px] font-extrabold leading-[0.78] tracking-tighter text-ink sm:text-[180px]"
      style={{ WebkitTextStroke: "3px #4a4f86" }}
    >
      {rank}
    </span>
    <TitleArt
      title={t}
      nameClass="text-base"
      className="relative aspect-[2/3] w-32 rounded-md shadow-2xl shadow-black/60 ring-1 ring-white/5 transition duration-300 group-hover/card:scale-[1.04] group-hover/card:ring-star/70 group-focus-visible/card:scale-[1.04] motion-reduce:transition-none sm:w-36"
    />
  </Link>
);

export default TopTenCard;
