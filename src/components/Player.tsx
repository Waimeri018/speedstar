import { useState } from "react";
import type { WatchSource } from "../lib/library";

type Props = {
  title: string;
  /** What is playing, for example the film's name or "Season 1, Episode 3". */
  label: string;
  sources: WatchSource[];
  playing: boolean;
  onPlay: () => void;
  /** A picture to show before pressing play. */
  cover?: string | null;
};

/** The video player, with a button for each server so you can switch if one is slow or down. */
const Player = ({ title, label, sources, playing, onPlay, cover }: Props) => {
  const [index, setIndex] = useState(0);
  const source = sources[Math.min(index, sources.length - 1)];
  if (!source) return null;

  return (
    <div>
      <div className="aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-black">
        {playing ? (
          source.type === "file" ? (
            <video key={source.src} className="h-full w-full" src={source.src} controls autoPlay playsInline title={label} />
          ) : (
            <iframe
              key={source.src}
              className="h-full w-full"
              src={source.src}
              title={`Watch ${label}`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          )
        ) : (
          <button type="button" onClick={onPlay} className="group relative block h-full w-full" aria-label={`Play ${label}`}>
            {cover && <img src={cover} alt="" className="h-full w-full object-cover opacity-70" />}
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-star text-3xl text-black transition group-hover:scale-105">&#9654;</span>
            </span>
          </button>
        )}
      </div>

      {sources.length > 1 && (
        <div className="mt-3 flex max-w-4xl flex-wrap items-center gap-2" role="group" aria-label={`Servers for ${title}`}>
          <span className="text-sm text-muted">Servers:</span>
          {sources.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                if (!playing) onPlay();
              }}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${i === index ? "border-star bg-star text-black" : "border-line text-muted hover:text-cream"}`}
            >
              {s.name}
            </button>
          ))}
        </div>
      )}
      {sources.length > 1 && <p className="mt-2 text-xs text-muted">If the video does not load or keeps stopping, try another server.</p>}
      {source.credit && <p className="mt-2 text-xs text-muted">{source.credit}</p>}
    </div>
  );
};

export default Player;
