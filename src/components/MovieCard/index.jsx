import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../../services/movieApi';
import { useMovies } from '../../context/MovieContext';

export default function MovieCard({ movie }) {
  const { toggleFavorite, toggleWatchlist, isFavorite, isInWatchlist } = useMovies();
  const fav = isFavorite(movie.id);
  const inWatchlist = isInWatchlist(movie.id);

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`} className="movie-poster-link">
        <img
          src={
            movie.poster_path
              ? `${IMAGE_BASE_URL}${movie.poster_path}`
              : 'https://via.placeholder.com/500x750?text=No+Image'
          }
          alt={movie.title}
          className="movie-poster"
          loading="lazy"
        />
      </Link>
      <div className="movie-info">
        <div className="movie-card-header">
          <Link to={`/movie/${movie.id}`} className="movie-title-link">
            <h3>{movie.title}</h3>
          </Link>
          <span className="rating-badge">★ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</span>
        </div>

        <p className="release-date">
          <strong>RELEASE DATE:</strong> {movie.release_date || 'N/A'}
        </p>

        <p className="overview">{movie.overview || 'No description available.'}</p>

        <div className="movie-card-actions">
          <Link to={`/movie/${movie.id}`} className="btn-secondary btn-sm">
            Details
          </Link>
          <button
            type="button"
            className={`btn-action ${fav ? 'active-fav' : ''}`}
            onClick={() => toggleFavorite(movie)}
          >
            {fav ? '♥ Favorited' : '♡ Favorite'}
          </button>
          <button
            type="button"
            className={`btn-action ${inWatchlist ? 'active-watch' : ''}`}
            onClick={() => toggleWatchlist(movie)}
          >
            {inWatchlist ? '✓ Watchlisted' : '+ Watchlist'}
          </button>
        </div>
      </div>
    </div>
  );
}