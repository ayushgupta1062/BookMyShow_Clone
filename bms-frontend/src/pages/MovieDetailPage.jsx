import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { readPublicList, showAPI } from '../services/api';
import './MovieDetailPage.css';

export default function MovieDetailPage({ catalog }) {
  const { id } = useParams();
  const movie = catalog.movies.find(movie => String(movie.id) === id);
  if (movie) return <MovieDetail key={id} movie={movie} />;
  return (
    <div className="page container">
      {catalog.status === 'loading' ? <p role="status">Checking the movie catalog…</p> : (
        <>
          <h2>{catalog.status === 'live' ? 'Movie not found' : 'This movie is temporarily unavailable'}</h2>
          <Link to="/movies" className="view-all-link">Browse movies →</Link>
        </>
      )}
    </div>
  );
}

function MovieDetail({ movie }) {
  const { id } = movie;
  const [response, setResponse] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    readPublicList(config => showAPI.getByMovie(id, config), controller.signal)
      .then(shows => setResponse({ attempt, shows, failed: false }))
      .catch(() => {
        if (!controller.signal.aborted) setResponse({ attempt, shows: [], failed: true });
      });
    return () => controller.abort();
  }, [id, attempt]);

  const latest = response?.attempt === attempt ? response : null;
  const shows = latest?.shows ?? [];
  const availableDates = [...new Set(shows.map(s => s.startTime.split('T')[0]))].sort();
  const displayDate = availableDates.includes(selectedDate) ? selectedDate : availableDates[0];
  const filteredShows = shows.filter(s => s.startTime.startsWith(displayDate));

  // Group shows by theater
  const showsByTheater = filteredShows.reduce((acc, show) => {
    const tName = show.screen.theater.name;
    if (!acc[tName]) acc[tName] = [];
    acc[tName].push(show);
    return acc;
  }, {});

  return (
    <div className="page movie-detail-page">
      <div className="movie-banner">
        <div className="banner-bg" style={{backgroundImage: `url(${movie.posterUrl})`}}></div>
        <div className="container banner-content">
          <img src={movie.posterUrl} alt={movie.title} className="detail-poster" />
          <div className="detail-info">
            <h1 className="detail-title">{movie.title}</h1>
            <div className="detail-meta">
              {movie.durationMins && <span className="badge badge-gold">{movie.durationMins} min</span>}
              {movie.language && <span className="badge badge-red">{movie.language}</span>}
              {movie.genre && <span>{movie.genre}</span>}
              {movie.releaseDate && <span>📅 {movie.releaseDate}</span>}
            </div>
            <p className="detail-desc">{movie.description}</p>
          </div>
        </div>
      </div>

      <div className="container shows-section">
        <h2 className="section-title mb-4">Book <span className="gradient-text">Tickets</span></h2>

        {!latest ? (
          <div className="empty-state showtimes-status" role="status">
            <p>Loading live showtimes. The booking service may need a moment to start.</p>
          </div>
        ) : latest.failed ? (
          <div className="empty-state showtimes-status" role="alert">
            <p>Live showtimes are temporarily unavailable.</p>
            <button className="btn-outline mt-3" onClick={() => setAttempt(value => value + 1)}>Try again</button>
          </div>
        ) : availableDates.length > 0 ? (
          <>
            <div className="date-selector">
              {availableDates.map(date => (
                <button
                  key={date}
                  className={`date-btn ${displayDate === date ? 'active' : ''}`}
                  onClick={() => setSelectedDate(date)}
                >
                  <div className="date-month">{new Date(date).toLocaleString('default', { month: 'short' })}</div>
                  <div className="date-day">{new Date(date).getDate()}</div>
                </button>
              ))}
            </div>

            <div className="theater-list">
              {Object.entries(showsByTheater).map(([theaterName, tShows]) => (
                <div key={theaterName} className="theater-item glass-card">
                  <h3 className="theater-name">🏛️ {theaterName}</h3>
                  <div className="show-times">
                    {tShows.map(show => {
                      const time = new Date(show.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                      return (
                        <Link key={show.id} to={`/shows/${show.id}`} className="time-btn">
                          {time}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
              {Object.keys(showsByTheater).length === 0 && (
                <p>No shows available for this date.</p>
              )}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <p>No shows are currently scheduled for this movie.</p>
          </div>
        )}
      </div>
    </div>
  );
}
