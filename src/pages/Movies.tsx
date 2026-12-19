import Browse from "./Browse";

const Movies = () => (
  <Browse kind="movie" heading="Movies" blurb="Pick a genre, then choose a film to watch." noun={["film", "films"]} />
);

export default Movies;
