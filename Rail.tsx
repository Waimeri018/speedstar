import { ReactNode } from "react";
import { Link } from "react-router-dom";

type Props = { title: string; to?: string; children: ReactNode };

const Rail = ({ title, to, children }: Props) => (
  <section className="mt-10">
    <div className="mb-3.5 flex items-baseline justify-between">
      <h2 className="text-2xl font-bold">{title}</h2>
      {to && (
        <Link to={to} className="text-sm text-muted hover:text-star">
          See all
        </Link>
      )}
    </div>
    <div className="flex snap-x gap-3.5 overflow-x-auto pb-3">{children}</div>
  </section>
);

export default Rail;
