import { ReactNode, useRef } from "react";
import { Link } from "react-router-dom";

type Props = { title: string; to?: string; children: ReactNode; subtitle?: string };

/** Full-width scrolling row with a heading and previous/next arrows. */
const Rail = ({ title, to, subtitle, children }: Props) => {
  const scroller = useRef<HTMLDivElement>(null);

  const page = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "absolute inset-y-0 z-10 hidden w-10 items-center justify-center bg-ink/70 text-3xl text-cream opacity-0 transition hover:bg-ink/90 focus-visible:opacity-100 group-hover/rail:opacity-100 md:flex lg:w-14";

  return (
    <section className="group/rail relative -mx-4 mt-8 sm:-mx-8 lg:-mx-14">
      <div className="mb-1 flex items-baseline gap-4 px-4 sm:px-8 lg:px-14">
        <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
        {to && (
          <Link to={to} className="text-sm font-semibold text-star opacity-80 hover:opacity-100">
            Explore all &rsaquo;
          </Link>
        )}
      </div>
      {subtitle && <p className="px-4 text-sm text-muted sm:px-8 lg:px-14">{subtitle}</p>}
      <div className="relative">
        <button type="button" aria-label={`Scroll ${title} back`} onClick={() => page(-1)} className={`${arrow} left-0`}>
          &#8249;
        </button>
        <div
          ref={scroller}
          className="no-scrollbar flex snap-x scroll-px-4 gap-2.5 overflow-x-auto px-4 py-4 sm:scroll-px-8 sm:px-8 lg:scroll-px-14 lg:px-14"
        >
          {children}
        </div>
        <button type="button" aria-label={`Scroll ${title} forward`} onClick={() => page(1)} className={`${arrow} right-0`}>
          &#8250;
        </button>
      </div>
    </section>
  );
};

export default Rail;
