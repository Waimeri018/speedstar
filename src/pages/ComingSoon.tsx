import { Link } from "react-router-dom";

type Props = { title: string; step: number };

const ComingSoon = ({ title, step }: Props) => (
  <section className="mx-auto mt-24 max-w-md text-center">
    <h1 className="text-4xl font-extrabold">{title}</h1>
    <p className="mt-3 text-muted">This page is built in Step {step}. Check back after the next commit.</p>
    <Link to="/" className="mt-6 inline-block rounded-full bg-star px-6 py-3 font-bold text-black hover:brightness-110">
      Back to Home
    </Link>
  </section>
);

export default ComingSoon;
