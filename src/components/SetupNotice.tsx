import { hasToken } from "../lib/tmdb";

/** Shown only until a TMDB token has been added. */
const SetupNotice = () =>
  hasToken ? null : (
    <div role="status" className="mx-auto my-8 max-w-2xl rounded-xl border border-star/50 bg-surface p-6">
      <h2 className="text-xl font-bold text-star">One quick setup step</h2>
      <p className="mt-2 text-cream/90">Speedstar loads its movies and series from TMDB, which needs a free token.</p>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-cream/90">
        <li>
          Create a free account at{" "}
          <a className="text-star underline" href="https://www.themoviedb.org/signup" target="_blank" rel="noreferrer">
            themoviedb.org
          </a>
          , then open Settings, then API.
        </li>
        <li>Copy the &ldquo;API Read Access Token&rdquo;.</li>
        <li>
          In your repo, open <code className="rounded bg-ink px-1.5">src/lib/config.ts</code> and paste it between the
          quotes.
        </li>
      </ol>
    </div>
  );

export default SetupNotice;
