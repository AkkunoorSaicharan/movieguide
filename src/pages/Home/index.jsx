import { useState, useEffect } from 'react';
import SearchBar from '../../components/SearchBar';
import FilterBar from '../../components/FilterBar';
import MovieCard from '../../components/MovieCard';
import SkeletonCard from '../../components/SkeletonCard';
import { searchMovies, getGenres } from '../../services/movieApi';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('Jurassic Park');
  const [query, setQuery] = useState('Jurassic Park');
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortBy, setSortBy] = useState('');
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    getGenres()
      .then((data) => setGenres(data.genres || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const loadMovies = async () => {
      if (!query.trim()) return;
      setLoading(true);
      setError('');
      try {
        const data = await searchMovies(query, page);
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      } catch {
        setError('Failed to fetch movies. Please check your TMDB API key in .env');
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, [query, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setQuery(searchTerm);
    setPage(1);
  };

  const processedMovies = movies
    .filter((movie) => (movie.vote_average || 0) >= minRating)
    .filter((movie) =>
      selectedGenre ? (movie.genre_ids || []).includes(Number(selectedGenre)) : true
    )
    .sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.release_date || 0) - new Date(a.release_date || 0);
      }
      if (sortBy === 'date-asc') {
        return new Date(a.release_date || 0) - new Date(b.release_date || 0);
      }
      if (sortBy === 'rating-desc') {
        return (b.vote_average || 0) - (a.vote_average || 0);
      }
      return 0;
    });

  return (
    <div className="movie-app-container">
      <header className="home-intro">
        <div>
          <span className="home-kicker">Discover cinema</span>
          <h1>Find your next favorite.</h1>
        </div>
        <p>Search the biggest films, explore ratings, and keep a personal watchlist of what deserves your screen time.</p>
      </header>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSearchSubmit={handleSearchSubmit}
      />

      <FilterBar
        sortBy={sortBy}
        onSortChange={setSortBy}
        minRating={minRating}
        onRatingChange={setMinRating}
        genres={genres}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
      />

      {error && <div className="error-banner">{error}</div>}

      <div className="movies-grid">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
        ) : processedMovies.length === 0 ? (
          <div className="empty-state">No movies match your criteria.</div>
        ) : (
          processedMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        )}
      </div>

      <div className="pagination-controls">
        <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(p - 1, 1))}>
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
        >
          Next
        </button>
      </div>
    </div>
  );
}