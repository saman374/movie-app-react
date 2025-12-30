import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const [fav, setFav] = useState([]);

  useEffect(() => {
    setFav(JSON.parse(localStorage.getItem("favorites")) || []);
  }, []);

  return (
    <div className="container">
      <h2>Favorites</h2>
      <div className="grid">
        {fav.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
