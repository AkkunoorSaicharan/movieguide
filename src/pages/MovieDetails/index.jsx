import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails, IMAGE_BASE_URL, BACKDROP_BASE_URL } from '../../services/movieApi';
import { useMovies } from '../../context/MovieContext';
import MovieCard from '../../components/MovieCard';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toggleFavorite, toggleWatchlist, isFavorite, isInWatchlist, addRecentlyViewed } = useMovies();

  useEffect(() => {
    setLoading(true);
    getMovieDetails(id)
      .then((data) => {
        setMovie(data);
        addRecentlyViewed({
          id: data.id,
          title: data.title,
          poster_path: data.poster_path,
          release_date: data.release_date,
          vote_average: data.vote_average,
          overview: data.overview,
        });
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="movie-app-container"><p className="loading-text">Loading details...</p></div>;
  if (!movie) return <div className="movie-app-container"><p className="empty-state">Movie not found.</p></div>;

  const trailer = movie.videos?.results?.find(
    (v) => v.site === 'YouTube' && v.type === 'Trailer'
  );
  const cast = movie.credits?.cast?.slice(0, 6) || [];
  const similar = movie.similar?.results?.slice(0, 4) || [];

  return (
    <div className="movie-details-page">
      <div
        className="details-hero"
        style={{
          backgroundImage: movie.backdrop_path
            ? `linear-gradient(to bottom, rgba(15,23,42,0.7), #0f172a), url(${BACKDROP_BASE_URL}${movie.backdrop_path})`
            : 'none',
        }}
      >
        <div className="movie-app-container details-hero-content">
          <img
            src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/300x450'}
            alt={movie.title}
            className="details-poster"
          />
          <div className="details-meta">
            <h1>{movie.title}</h1>
            <div className="details-badges">
              <span>★ {movie.vote_average?.toFixed(1)}</span>
              <span>{movie.release_date}</span>
              <span>{movie.runtime} min</span>
            </div>
            <div className="genre-tags">
              {movie.genres?.map((g) => (
                <span key={g.id} className="genre-tag">{g.name}</span>
              ))}
            </div>
            <p className="details-overview">{movie.overview}</p>
            <div className="details-actions">
              <button className="btn-primary" onClick={() => toggleFavorite(movie)}>
                {isFavorite(movie.id) ? '♥ Remove Favorite' : '♡ Add to Favorites'}
              </button>
              <button className="btn-secondary" onClick={() => toggleWatchlist(movie)}>
                {isInWatchlist(movie.id) ? '✓ In Watchlist' : '+ Add to Watchlist'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="movie-app-container">
        {trailer && (
          <section className="details-section">
            <h2>Official Trailer</h2>
            <div className="trailer-wrapper">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}`}
                title="Movie Trailer"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {cast.length > 0 && (
          <section className="details-section">
            <h2>Top Cast</h2>
            <div className="cast-grid">
              {cast.map((person) => (
                <div key={person.id} className="cast-card">
                  <img
                    src={
                      person.profile_path
                        ? `${IMAGE_BASE_URL}${person.profile_path}`
                        : 'https://via.placeholder.com/150x200?text=No+Photo'
                    }
                    alt={person.name}
                  />
                  <strong>{person.name}</strong>
                  <span>{person.character}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {similar.length > 0 && (
          <section className="details-section">
            <h2>Similar Movies</h2>
            <div className="movies-grid">
              {similar.map((m) => <MovieCard key={m.id} movie={m} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}