import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { API_KEY, BASE_URL, IMAGE_URL } from "../api";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, []);

  const toggleFavorite = () => {
    let fav = JSON.parse(localStorage.getItem("favorites")) || [];
    if (fav.find(m => m.id === movie.id)) {
      fav = fav.filter(m => m.id !== movie.id);
    } else {
      fav.push(movie);
    }
    localStorage.setItem("favorites", JSON.stringify(fav));
    alert("Updated Favorites");
  };

  if (!movie) return <h2>Loading...</h2>;

  return (
    <div className="details">
      <img src={IMAGE_URL + movie.poster_path} />
      <div>
        <h1>{movie.title}</h1>
        <p>{movie.overview}</p>
        <p>⭐ {movie.vote_average}</p>
        <p>⏱ {movie.runtime} mins</p>
        <button onClick={toggleFavorite}>
          Add / Remove Favorite
        </button>
      </div>
    </div>
  );
}
