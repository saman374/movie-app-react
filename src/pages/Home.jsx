import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { API_KEY, BASE_URL } from "../api";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("avengers");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchMovies();
  }, [page]);

  const fetchMovies = async () => {
    const res = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`
    );
    const data = await res.json();
    setMovies(prev => [...prev, ...data.results]);
  };

  const searchMovie = e => {
    e.preventDefault();
    setMovies([]);
    setPage(1);
    fetchMovies();
  };

  return (
    <div className="container">
      <form onSubmit={searchMovie}>
        <input
          placeholder="Search movies..."
          onChange={e => setQuery(e.target.value)}
        />
      </form>

      <div className="grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      <button className="load" onClick={() => setPage(page + 1)}>
        Load More
      </button>
    </div>
  );
}
