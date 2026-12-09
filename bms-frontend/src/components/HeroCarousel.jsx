import { useState } from 'react';
import { Link } from 'react-router-dom';
import './HeroCarousel.css';

const fallbackBackdrop = 'https://image.tmdb.org/t/p/w1280/5Eip60UDiPLASyKjmHPMruggTc4.jpg';

export default function HeroCarousel({ movies }) {
  const [index, setIndex] = useState(0);
  const movie = movies[index % movies.length];
  const backdrop = movie?.backdropUrl || fallbackBackdrop;

  return (
    <section className="cinema-hero" aria-label="Cinema booking">
      <img key={backdrop} className="cinema-hero-art" src={backdrop} alt="" fetchPriority="high"
        onError={event => { event.currentTarget.style.visibility = 'hidden'; }} />
      <div className="container cinema-hero-inner">
        <div className="cinema-hero-copy">
          <p className="cinema-kicker">Cinema booking demo</p>
          <h1>Find your next<br />movie night.</h1>
          <p>Explore showtimes, choose your seats, and book a demo ticket in minutes.</p>
          <a className="btn-primary" href="#now-showing">Explore movies <span aria-hidden="true">↓</span></a>
        </div>
        {movie && (
          <div className="cinema-feature">
            <div>
              <p className="cinema-kicker">Featured film</p>
              <Link to={`/movies/${movie.id}`}>{movie.title} <span aria-hidden="true">↗</span></Link>
            </div>
            {movies.length > 1 && <div className="cinema-feature-controls">
              <button type="button" aria-label="Previous featured movie"
                onClick={() => setIndex((index + movies.length - 1) % movies.length)}>‹</button>
              <button type="button" aria-label="Next featured movie"
                onClick={() => setIndex((index + 1) % movies.length)}>›</button>
            </div>}
          </div>
        )}
      </div>
    </section>
  );
}
