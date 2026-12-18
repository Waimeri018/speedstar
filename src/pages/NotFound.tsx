import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="mx-auto mt-24 max-w-md text-center">
    <h1 className="text-4xl font-extrabold">Page not found</h1>
    <p className="mt-3 text-muted">The page you opened doesn&rsquo;t exist. Go back to Home to keep watching.</p>
    <Link to="/" className="mt-6 inline-block rounded-full bg-star px-6 py-3 font-bold text-black hover:brightness-110">
      Back to Home
    </Link>
  </section>
);

export default NotFound;
