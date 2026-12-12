import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchMovies, IMAGE_BASE_URL } from '../../services/movieApi';

export default function SearchBar({ searchTerm, onSearchChange, onSearchSubmit }) {
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchTerm.trim().length >= 2) {
        try {
          const data = await searchMovies(searchTerm, 1);
          setSuggestions((data.results || []).slice(0, 5));
        } catch {
          setSuggestions([]);
        }
      } else {
        setSuggestions([]);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  return (
    <div className="search-bar-wrapper">
      <form
        onSubmit={(e) => {
          setShowDropdown(false);
          onSearchSubmit(e);
        }}
        className="search-bar-form"
      >
        <label htmlFor="movie-search">MOVIE NAME</label>
        <div className="search-input-row">
          <input
            id="movie-search"
            type="text"
            value={searchTerm}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setShowDropdown(true);
            }}
            placeholder="Search movies by title..."
            autoComplete="off"
          />
          <button type="submit">Search!</button>
        </div>
      </form>

      {showDropdown && suggestions.length > 0 && (
        <ul className="search-suggestions">
          {suggestions.map((movie) => (
            <li
              key={movie.id}
              onMouseDown={() => {
                setShowDropdown(false);
                navigate(`/movie/${movie.id}`);
              }}
            >
              <img
                src={
                  movie.poster_path
                    ? `${IMAGE_BASE_URL}${movie.poster_path}`
                    : 'https://via.placeholder.com/40x60?text=NA'
                }
                alt={movie.title}
              />
              <div>
                <strong>{movie.title}</strong>
                <span>{movie.release_date ? movie.release_date.slice(0, 4) : 'N/A'}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}