import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useMovies } from '../../context/MovieContext';
import MovieCard from '../../components/MovieCard';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { favorites, watchlist, recentlyViewed } = useMovies();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      updateProfile({ avatar: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    updateProfile({ name, email });
    setEditing(false);
  };

  return (
    <div className="movie-app-container">
      <div className="profile-header-card">
        <div className="profile-avatar-section">
          <img
            src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&size=128&background=007bff&color=fff`}
            alt={user.name}
            className="profile-avatar-large"
          />
          <label className="btn-secondary btn-sm upload-btn">
            Change Photo
            <input type="file" accept="image/*" onChange={handleAvatarUpload} hidden />
          </label>
        </div>

        <div className="profile-details-section">
          {editing ? (
            <form onSubmit={handleSave} className="profile-edit-form">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" />
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
              <div className="profile-btn-row">
                <button type="submit" className="btn-primary">Save Changes</button>
                <button type="button" className="btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
              <p className="member-since">Member since: {user.createdAt}</p>
              <div className="profile-stats">
                <span><strong>{favorites.length}</strong> Favorites</span>
                <span><strong>{watchlist.length}</strong> Watchlist</span>
                <span><strong>{recentlyViewed.length}</strong> Recently Viewed</span>
              </div>
              <div className="profile-btn-row">
                <button className="btn-secondary" onClick={() => setEditing(true)}>Edit Profile</button>
                <button className="btn-danger" onClick={logout}>Logout</button>
              </div>
            </>
          )}
        </div>
      </div>

      <section className="details-section">
        <h3>Recently Viewed Movies</h3>
        {recentlyViewed.length === 0 ? (
          <p className="empty-state">No recently viewed movies yet.</p>
        ) : (
          <div className="movies-grid">
            {recentlyViewed.map((m) => <MovieCard key={m.id} movie={m} />)}
          </div>
        )}
      </section>

      <section className="details-section">
        <h3>Favorite Movies</h3>
        {favorites.length === 0 ? (
          <p className="empty-state">No favorite movies saved.</p>
        ) : (
          <div className="movies-grid">
            {favorites.map((m) => <MovieCard key={m.id} movie={m} />)}
          </div>
        )}
      </section>

      <section className="details-section">
        <h3>Watchlist</h3>
        {watchlist.length === 0 ? (
          <p className="empty-state">No watchlist movies saved.</p>
        ) : (
          <div className="movies-grid">
            {watchlist.map((m) => <MovieCard key={m.id} movie={m} />)}
          </div>
        )}
      </section>
    </div>
  );
}