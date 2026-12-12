import { createContext, useContext, useState, useEffect } from 'react';
import { getFromStorage, saveToStorage } from '../utils/storage';
import { useAuth } from './AuthContext';

const MovieContext = createContext();

export function MovieProvider({ children }) {
  const { user } = useAuth();
  const storageSuffix = user ? `_${user.id}` : '_guest';

  const [favorites, setFavorites] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setFavorites(getFromStorage(`msg_favorites${storageSuffix}`, []));
    setWatchlist(getFromStorage(`msg_watchlist${storageSuffix}`, []));
    setRecentlyViewed(getFromStorage(`msg_recent${storageSuffix}`, []));
  }, [storageSuffix]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const toggleFavorite = (movie) => {
    const exists = favorites.some((m) => m.id === movie.id);
    const updated = exists
      ? favorites.filter((m) => m.id !== movie.id)
      : [movie, ...favorites];
    setFavorites(updated);
    saveToStorage(`msg_favorites${storageSuffix}`, updated);
    showToast(
      exists ? `Removed "${movie.title}" from Favorites` : `Added "${movie.title}" to Favorites`,
      exists ? 'warning' : 'success'
    );
  };

  const toggleWatchlist = (movie) => {
    const exists = watchlist.some((m) => m.id === movie.id);
    const updated = exists
      ? watchlist.filter((m) => m.id !== movie.id)
      : [movie, ...watchlist];
    setWatchlist(updated);
    saveToStorage(`msg_watchlist${storageSuffix}`, updated);
    showToast(
      exists ? `Removed "${movie.title}" from Watchlist` : `Added "${movie.title}" to Watchlist`,
      exists ? 'warning' : 'success'
    );
  };

  const addRecentlyViewed = (movie) => {
    const filtered = recentlyViewed.filter((m) => m.id !== movie.id);
    const updated = [movie, ...filtered].slice(0, 10);
    setRecentlyViewed(updated);
    saveToStorage(`msg_recent${storageSuffix}`, updated);
  };

  const isFavorite = (id) => favorites.some((m) => m.id === id);
  const isInWatchlist = (id) => watchlist.some((m) => m.id === id);

  return (
    <MovieContext.Provider
      value={{
        favorites,
        watchlist,
        recentlyViewed,
        toggleFavorite,
        toggleWatchlist,
        addRecentlyViewed,
        isFavorite,
        isInWatchlist,
        toast,
      }}
    >
      {children}
      {toast && <div className={`toast-notification toast-${toast.type}`}>{toast.message}</div>}
    </MovieContext.Provider>
  );
}

export const useMovies = () => useContext(MovieContext);