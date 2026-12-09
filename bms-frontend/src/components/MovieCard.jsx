import { Link } from 'react-router-dom';
import './MovieCard.css';

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className="movie-card">
      <div className="movie-poster-wrap">
        {movie.posterUrl && (
          <img src={movie.posterUrl} alt="" className="movie-poster" loading="lazy" decoding="async"
            onError={event => { event.currentTarget.hidden = true; }} />
        )}
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-meta">
          {movie.language && <span className="meta-tag">{movie.language}</span>}
          {movie.durationMins > 0 && <span className="meta-tag">{movie.durationMins} min</span>}
        </div>
        <span className="movie-card-action">View showtimes <span aria-hidden="true">↗</span></span>
      </div>
    </Link>
  );
}
