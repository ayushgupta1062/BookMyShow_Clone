import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { movieAPI } from '../services/api';
import MovieCard from '../components/MovieCard';
import HeroCarousel from '../components/HeroCarousel';
import './HomePage.css';

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    movieAPI.getAll({ signal: controller.signal })
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error('Invalid movie catalog');
        setMovies(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [attempt]);

  return (
    <div className="page home-page">
      {!loading && movies.length > 0 && (
        <HeroCarousel movies={movies} />
      )}

      <section className="section container">
        <div className="section-header">
          <h2 className="section-title">Recommended <span className="gradient-text">Movies</span></h2>
          <Link to="/movies" className="view-all-link">See all →</Link>
        </div>

        {loading ? (
          <div className="movies-grid">
            {[1, 2, 3, 4, 5].map(i => <div key={i} className="movie-card skeleton" style={{ height: '380px' }}></div>)}
          </div>
        ) : failed ? (
          <div className="empty-state" role="alert">
            <p>The movie catalog is temporarily unavailable.</p>
            <button className="btn-outline mt-3" onClick={() => {
              setLoading(true);
              setFailed(false);
              setAttempt(value => value + 1);
            }}>Try again</button>
          </div>
        ) : (
          <div className="movies-grid">
            {movies.slice(1).map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
