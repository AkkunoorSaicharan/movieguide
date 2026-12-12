import { useMovies } from '../../context/MovieContext';
import MovieCard from '../../components/MovieCard';

export default function Watchlist() {
  const { watchlist } = useMovies();

  return (
    <div className="movie-app-container">
      <h1 className="page-heading">My Watchlist ({watchlist.length})</h1>
      {watchlist.length === 0 ? (
        <div className="empty-state">Your watchlist is empty. Browse movies to add some!</div>
      ) : (
        <div className="movies-grid">
          {watchlist.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      )}
    </div>
  );
}