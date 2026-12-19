import type { Title } from "../data/catalogue";

type Props = { title: Title; className?: string; showName?: boolean; nameClass?: string };

/**
 * Placeholder artwork built from the title's hue, so every card looks distinct
 * until real key art arrives with the licensed catalogue.
 */
const TitleArt = ({ title: t, className = "", showName = true, nameClass = "text-lg" }: Props) => {
  const h = t.hue;
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, hsl(${(h + 30) % 360} 85% 60% / .55), transparent 55%),
          radial-gradient(90% 80% at 10% 100%, hsl(${(h + 300) % 360} 70% 35% / .7), transparent 60%),
          linear-gradient(150deg, hsl(${h} 65% 38%), hsl(${(h + 40) % 360} 60% 12%))`,
      }}
    >
      {/* Abstract "horizon" so cards feel like stills rather than flat swatches. */}
      <div
        className="absolute -bottom-1/3 left-1/2 aspect-square w-[140%] -translate-x-1/2 rounded-full opacity-40"
        style={{ background: `radial-gradient(circle, hsl(${(h + 60) % 360} 90% 70% / .45), transparent 60%)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      {showName && (
        <span className={`absolute bottom-2.5 left-3 right-3 font-display font-extrabold uppercase leading-[0.95] tracking-tight text-white drop-shadow ${nameClass}`}>
          {t.title}
        </span>
      )}
    </div>
  );
};

export default TitleArt;
