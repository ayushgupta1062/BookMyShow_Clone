import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import HeroCarousel from '../components/HeroCarousel';
import './HomePage.css';

export default function HomePage({ movies }) {
  return (
    <div className="page home-page">
      <HeroCarousel movies={movies} />

      <section className="section container">
        <div className="section-header">
          <h2 className="section-title">Recommended <span className="gradient-text">Movies</span></h2>
          <Link to="/movies" className="view-all-link">See all →</Link>
        </div>

        {movies.length > 0 ? (
          <div className="movies-grid">
            {(movies.length > 1 ? movies.slice(1) : movies).map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="empty-state"><p>No movies are currently listed.</p></div>
        )}
      </section>
    </div>
  );
}
