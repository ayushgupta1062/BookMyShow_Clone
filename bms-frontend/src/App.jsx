import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import ChatbotWidget from './components/ChatbotWidget';

// Protected Route Wrapper
function AdminRoute({ children }) {
  const { user } = useAuth();
  return user && user.role === 'ROLE_ADMIN' ? children : <Navigate to="/" />;
}

function BookingAssistant() {
  const { user } = useAuth();
  return <ChatbotWidget key={user?.id ?? 'guest'} />;
}

// Pages
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import MovieDetailPage from './pages/MovieDetailPage';
import ShowPage from './pages/ShowPage';
import CartPage from './pages/CartPage';
import Auth from './pages/Auth';
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const Profile = lazy(() => import('./pages/Profile'));

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Suspense fallback={<p className="page container" role="status">Loading…</p>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/movies/:id" element={<MovieDetailPage />} />
          <Route path="/shows/:id" element={<ShowPage />} />
          <Route path="/cart/:cartId" element={<CartPage />} />
          
          {/* Auth */}
          <Route path="/login" element={<Auth isLogin={true} />} />
          <Route path="/signup" element={<Auth isLogin={false} />} />

          <Route path="/profile" element={<Profile />} />
          
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
        <BookingAssistant />
      </Router>
    </AuthProvider>
  );
}
