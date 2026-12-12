import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setMenuOpen(false);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          MovieGuide
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/movies" onClick={() => setMenuOpen(false)}>Movies</NavLink>
          <NavLink to="/trending" onClick={() => setMenuOpen(false)}>Trending</NavLink>
          <NavLink to="/top-rated" onClick={() => setMenuOpen(false)}>Top Rated</NavLink>
          <NavLink to="/upcoming" onClick={() => setMenuOpen(false)}>Upcoming</NavLink>

          {user ? (
            <>
              <NavLink to="/watchlist" onClick={() => setMenuOpen(false)}>Watchlist</NavLink>
              <NavLink to="/favorites" onClick={() => setMenuOpen(false)}>Favorites</NavLink>
              <div className="profile-dropdown-wrapper">
                <button
                  className="profile-trigger"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <img
                    src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=007bff&color=fff`}
                    alt={user.name}
                    className="nav-avatar"
                  />
                  <span>{user.name} ▾</span>
                </button>
                {dropdownOpen && (
                  <div className="profile-dropdown">
                    <Link to="/profile" onClick={() => { setDropdownOpen(false); setMenuOpen(false); }}>
                      Profile
                    </Link>
                    <button onClick={handleLogout}>Logout</button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="auth-nav-buttons">
              <NavLink to="/login" className="btn-outline" onClick={() => setMenuOpen(false)}>
                Login
              </NavLink>
              <NavLink to="/register" className="btn-primary" onClick={() => setMenuOpen(false)}>
                Register
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}