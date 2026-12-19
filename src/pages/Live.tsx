import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { matches } from "../data/catalogue";
import MatchRow from "../components/MatchRow";
import Chip from "../components/Chip";

type Filter = "all" | "live" | "upcoming";
const ALL = "All competitions";

const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) => (
  <button
    aria-pressed={active}
    onClick={onClick}
    className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${active ? "border-star bg-star text-black" : "border-line text-muted hover:text-cream"}`}
  >
    {children}
  </button>
);

const Live = () => {
  const [params] = useSearchParams();
  const [filter, setFilter] = useState<Filter>("all");
  const [comp, setComp] = useState(ALL);
  const stageRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  const comps = useMemo(() => [ALL, ...Array.from(new Set(matches.map((m) => m.comp)))], []);
  const selected = matches.find((m) => m.id === params.get("match")) ?? matches.find((m) => m.live) ?? matches[0];

  const visible = matches.filter((m) => {
    const byStatus = filter === "all" || (filter === "live" ? m.live : !m.live);
    const byComp = comp === ALL || m.comp === comp;
    return byStatus && byComp;
  });

  // When a match is chosen from the list, bring the player into view.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stageRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [selected.id]);

  return (
    <>
      <h1 className="mt-8 text-4xl font-extrabold">Live football</h1>
      <p className="mt-1 text-muted">Watch matches as they happen and set reminders for kick-offs.</p>

      <section
        ref={stageRef}
        aria-label="Match player"
        className="mt-6 scroll-mt-24 overflow-hidden rounded-3xl border border-line bg-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <div className="text-sm text-muted">{selected.comp}</div>
            <h2 className="text-xl font-bold">
              {selected.home} vs {selected.away}
            </h2>
          </div>
          {selected.live ? (
            <div className="flex items-center gap-4">
              <span className="font-display text-3xl font-extrabold">
                {selected.homeScore}&ndash;{selected.awayScore}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-live px-3 py-0.5 text-sm font-bold text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white motion-reduce:animate-none" />
                LIVE {selected.minute}&rsquo;
              </span>
            </div>
          ) : (
            <span className="rounded-full border border-line px-3 py-0.5 text-sm font-semibold text-muted">
              Kicks off {selected.kickoff}
            </span>
          )}
        </div>

        <div className="grid aspect-video place-items-center bg-gradient-to-br from-[#1f2350] to-[#0a0c1e] p-6 text-center">
          <div>
            <div
              aria-hidden="true"
              className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-cream text-2xl text-ink"
            >
              &#9654;
            </div>
            <p className="mt-4 font-semibold">{selected.live ? "Stream not connected yet" : "Stream opens at kick-off"}</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-muted">
              The video player is built in Step 5. It will play streams you are licensed to show.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        <Chip active={filter === "all"} onClick={() => setFilter("all")}>All</Chip>
        <Chip active={filter === "live"} onClick={() => setFilter("live")}>Live now</Chip>
        <Chip active={filter === "upcoming"} onClick={() => setFilter("upcoming")}>Upcoming</Chip>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by competition">
        {comps.map((c) => (
          <Chip key={c} active={comp === c} onClick={() => setComp(c)}>{c}</Chip>
        ))}
      </div>

      {visible.length ? (
        <ul className="mt-6 grid gap-3 lg:grid-cols-2">
          {visible.map((m) => (
            <MatchRow key={m.id} match={m} selected={m.id === selected.id} />
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-muted">No matches fit those filters. Try another competition.</p>
      )}
    </>
  );
};

export default Live;
