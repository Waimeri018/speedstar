import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/live", label: "Live football" },
  { to: "/movies", label: "Movies" },
  { to: "/series", label: "Series" },
  { to: "/classics", label: "Free films" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setOpen(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  // On Home the header sits over the banner and turns solid once you scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const overlay = pathname === "/" && !scrolled && !open;

  return (
    <header className={`sticky top-0 z-20 flex flex-wrap items-center gap-5 border-b px-4 py-3.5 transition-colors duration-300 sm:px-8 lg:px-14 ${
        overlay ? "border-transparent bg-transparent" : "border-line bg-ink/95 backdrop-blur"
      }`}>
      <Link to="/" className="font-display text-2xl font-extrabold tracking-tight" aria-label="Speedstar home">
        Speed<span className="text-star">star</span>
      </Link>

      <button
        className="ml-auto rounded-lg border border-line bg-surface px-3 py-2 md:hidden"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen((o) => !o)}
      >
        Menu
      </button>

      <nav
        id="main-nav"
        aria-label="Main"
        className={`${open ? "flex" : "hidden"} basis-full flex-col gap-1 md:flex md:basis-auto md:flex-1 md:flex-row`}
      >
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `rounded-full px-3.5 py-2 font-semibold ${isActive ? "bg-surface/80 text-cream" : "text-cream/75 hover:text-cream"}`
            }
          >
            {l.label}
          </NavLink>
        ))}
        <form role="search" onSubmit={search} className="mt-2 flex md:ml-auto md:mt-0">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search movies and series"
            placeholder="Search movies and series"
            className="w-full rounded-l-full border border-line bg-surface px-4 py-2 text-sm text-cream placeholder:text-muted md:w-60"
          />
          <button type="submit" className="rounded-r-full bg-star px-4 py-2 text-sm font-bold text-black">
            Search
          </button>
        </form>
        <Link to="/login" className="rounded-full bg-star px-5 py-2 text-center font-bold text-black md:hidden">
          Sign in
        </Link>
      </nav>

      <Link to="/login" className="hidden rounded-full bg-star px-5 py-2.5 font-bold text-black hover:brightness-110 md:block">
        Sign in
      </Link>
    </header>
  );
};

export default Header;
