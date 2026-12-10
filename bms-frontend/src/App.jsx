import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import ChatbotWidget from './components/ChatbotWidget';
import { movieAPI, readPublicList } from './services/api';
import catalogSnapshot from './services/catalogSnapshot.json';

// Protected Route Wrapper
function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user && user.role === 'ROLE_ADMIN' ? children : <Navigate to="/" />;
}

// Pages
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import MovieDetailPage from './pages/MovieDetailPage';
import ShowPage from './pages/ShowPage';
import CartPage from './pages/CartPage';
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';

export default function App() {
  const [catalog, setCatalog] = useState({ movies: catalogSnapshot, status: 'loading' });
  const [catalogVersion, setCatalogVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    readPublicList(movieAPI.getAll, controller.signal)
      .then(movies => setCatalog({ movies, status: 'live' }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setCatalog(previous => ({ ...previous, status: 'unavailable' }));
        }
      });
    return () => controller.abort();
  }, [catalogVersion]);

  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage movies={catalog.movies} />} />
          <Route path="/movies" element={<MoviesPage movies={catalog.movies} />} />
          <Route path="/movies/:id" element={<MovieDetailPage catalog={catalog} />} />
          <Route path="/shows/:id" element={<ShowPage />} />
          <Route path="/cart/:cartId" element={<CartPage />} />

          {/* Auth */}
          <Route path="/login" element={<Auth isLogin={true} />} />
          <Route path="/signup" element={<Auth isLogin={false} />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/admin" element={
            <AdminRoute><AdminDashboard onCatalogChange={() => setCatalogVersion(version => version + 1)} /></AdminRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ChatbotWidget />
      </Router>
    </AuthProvider>
  );
}
