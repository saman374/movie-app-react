import { Link } from "react-router-dom";
import { IMAGE_URL } from "../api";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="card">
      <img src={IMAGE_URL + movie.poster_path} />
      <h4>{movie.title}</h4>
      <p>⭐ {movie.vote_average}</p>
    </Link>
  );
}
