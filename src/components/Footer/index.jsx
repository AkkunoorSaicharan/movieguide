export default function Footer() {
  return (
    <footer className="app-footer">
      <p>Movie Search Guide &copy; {new Date().getFullYear()} — Powered by TMDB API</p>
      <p className="footer-note">Demo authentication stored locally in browser storage.</p>
    </footer>
  );
}