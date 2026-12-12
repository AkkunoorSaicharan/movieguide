export default function FilterBar({
  sortBy,
  onSortChange,
  minRating,
  onRatingChange,
  genres = [],
  selectedGenre,
  onGenreChange,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Sort By:</label>
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="">Default</option>
          <option value="date-desc">Release Date (Newest)</option>
          <option value="date-asc">Release Date (Oldest)</option>
          <option value="rating-desc">Rating (Highest)</option>
        </select>
      </div>

      {genres.length > 0 && (
        <div className="filter-group">
          <label>Genre:</label>
          <select value={selectedGenre} onChange={(e) => onGenreChange(e.target.value)}>
            <option value="">All Genres</option>
            {genres.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="filter-group">
        <label>Minimum Rating: {minRating}</label>
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={minRating}
          onChange={(e) => onRatingChange(parseFloat(e.target.value))}
        />
      </div>
    </div>
  );
}