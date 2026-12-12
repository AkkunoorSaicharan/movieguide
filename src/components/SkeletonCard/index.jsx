export default function SkeletonCard() {
  return (
    <div className="movie-card skeleton-card">
      <div className="skeleton-poster"></div>
      <div className="skeleton-info">
        <div className="skeleton-line title"></div>
        <div className="skeleton-line meta"></div>
        <div className="skeleton-line text"></div>
        <div className="skeleton-line text short"></div>
      </div>
    </div>
  );
}