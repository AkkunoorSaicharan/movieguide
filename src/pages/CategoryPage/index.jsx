import { useState, useEffect } from 'react';
import MovieCard from '../../components/MovieCard';
import FilterBar from '../../components/FilterBar';
import SkeletonCard from '../../components/SkeletonCard';
import { getMoviesByCategory, getGenres } from '../../services/movieApi';

export default function CategoryPage({ category, title }) {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPage(1);
  }, [category]);

  useEffect(() => {
    getGenres().then((d) => setGenres(d.genres || [])).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    getMoviesByCategory(category, page)
      .then((data) => {
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      })
      .finally(() => setLoading(false));
  }, [category, page]);

  const filtered = movies
    .filter((m) => (m.vote_average || 0) >= minRating)
    .filter((m) => (selectedGenre ? (m.genre_ids || []).includes(Number(selectedGenre)) : true))
    .sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.release_date || 0) - new Date(a.release_date || 0);
      if (sortBy === 'date-asc') return new Date(a.release_date || 0) - new Date(b.release_date || 0);
      if (sortBy === 'rating-desc') return (b.vote_average || 0) - (a.vote_average || 0);
      return 0;
    });

  return (
    <div className="movie-app-container">
      <h1 className="page-heading">{title}</h1>
      <FilterBar
        sortBy={sortBy}
        onSortChange={setSortBy}
        minRating={minRating}
        onRatingChange={setMinRating}
        genres={genres}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
      />
      <div className="movies-grid">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          : filtered.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
      </div>
      <div className="pagination-controls">
        <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </div>
  );
}