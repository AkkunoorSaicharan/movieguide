import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { MovieProvider } from './context/MovieContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import MovieDetails from './pages/MovieDetails';
import Watchlist from './pages/Watchlist';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

export default function App() {
  return (
    <AuthProvider>
      <MovieProvider>
        <BrowserRouter>
          <div className="app-shell">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/movies" element={<CategoryPage category="popular" title="Popular Movies" />} />
                <Route path="/trending" element={<CategoryPage category="trending" title="Trending This Week" />} />
                <Route path="/top-rated" element={<CategoryPage category="top_rated" title="Top Rated Movies" />} />
                <Route path="/upcoming" element={<CategoryPage category="upcoming" title="Upcoming Releases" />} />
                <Route path="/movie/:id" element={<MovieDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/watchlist"
                  element={<ProtectedRoute><Watchlist /></ProtectedRoute>}
                />
                <Route
                  path="/favorites"
                  element={<ProtectedRoute><Favorites /></ProtectedRoute>}
                />
                <Route
                  path="/profile"
                  element={<ProtectedRoute><Profile /></ProtectedRoute>}
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </MovieProvider>
    </AuthProvider>
  );
}