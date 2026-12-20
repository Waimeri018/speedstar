import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-line px-4 pb-10 pt-8 text-sm text-muted sm:px-8 lg:px-14">
    <div className="font-display text-xl font-extrabold text-cream">
      Speed<span className="text-star">star</span>
    </div>
    <nav aria-label="Footer" className="my-3 flex flex-wrap gap-5">
      <Link to="/live" className="hover:text-star">Live football</Link>
      <Link to="/movies" className="hover:text-star">Movies</Link>
      <Link to="/series" className="hover:text-star">Series</Link>
      <Link to="/plans" className="hover:text-star">Plans</Link>
    </nav>
    <p>Speedstar streams only content it is licensed to show. Live match listings are placeholders.</p>
    <p className="mt-2">
      Film and series information, images and ratings come from{" "}
      <a href="https://www.themoviedb.org" target="_blank" rel="noreferrer" className="underline hover:text-star">
        TMDB
      </a>
      . This product uses the TMDB API but is not endorsed or certified by TMDB. Streaming availability data provided by
      JustWatch.
    </p>
  </footer>
);

export default Footer;
