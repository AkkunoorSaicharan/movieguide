import { useMovies } from '../../context/MovieContext';
import MovieCard from '../../components/MovieCard';

export default function Favorites() {
  const { favorites } = useMovies();

  return (
    <div className="movie-app-container">
      <h1 className="page-heading">My Favorite Movies ({favorites.length})</h1>
      {favorites.length === 0 ? (
        <div className="empty-state">You haven't added any favorite movies yet.</div>
      ) : (
        <div className="movies-grid">
          {favorites.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      )}
    </div>
  );
}