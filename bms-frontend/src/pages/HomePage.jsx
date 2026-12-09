import { Link } from 'react-router-dom';
import useMovieCatalog from '../hooks/useMovieCatalog';
import CatalogStatus from '../components/CatalogStatus';
import MovieCard from '../components/MovieCard';
import HeroCarousel from '../components/HeroCarousel';
import './HomePage.css';

export default function HomePage() {
  const catalog = useMovieCatalog();

  return (
    <main className="page home-page">
      <HeroCarousel movies={catalog.movies} />
      <section className="catalog-section container" id="now-showing" aria-labelledby="catalog-heading">
        <div className="catalog-heading">
          <div>
            <h2 id="catalog-heading" className="section-title">Now showing</h2>
            <p>Browse the demo lineup and pick a showtime.</p>
          </div>
          <Link to="/movies" className="catalog-link">All movies <span aria-hidden="true">↗</span></Link>
        </div>
        {catalog.movies.length > 0 ? (
          <div className="movies-grid">
            {catalog.movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
          </div>
        ) : <CatalogStatus {...catalog} emptyMessage="No movies are currently showing." />}
      </section>
      <footer className="cinema-footer">
        <div className="container">
          <strong>Matinee</strong>
          <span>Portfolio demo · Bookings and payments are simulated.</span>
          <a href="https://github.com/ayushgupta1062/BookMyShow_Clone">Source code ↗</a>
        </div>
      </footer>
    </main>
  );
}
