import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import './MoviesPage.css';

export default function MoviesPage({ movies }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';
  const query = search.trim().toLowerCase();
  const matchingMovies = movies.filter(movie => movie.title.toLowerCase().includes(query));

  function executeSearch(event) {
    event.preventDefault();
    const title = new FormData(event.currentTarget).get('title').trim();
    setSearchParams(title ? { search: title } : {});
  }

  return (
    <div className="page movies-page container">
      <div className="page-header">
        <div>
          <h1 className="section-title">Explore <span className="gradient-text">Movies</span></h1>
          <p className="section-subtitle">Find your next cinematic experience</p>
        </div>

        <form className="movies-search-form" onSubmit={executeSearch} role="search">
          <input
            key={search}
            type="search"
            name="title"
            aria-label="Movie title"
            placeholder="Search by title..."
            className="input-field search-input"
            defaultValue={search}
          />
          <button type="submit" className="btn-primary search-btn">Search</button>
        </form>
      </div>

      {matchingMovies.length > 0 ? (
        <div className="movies-grid">
          {matchingMovies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      ) : (
        <div className="empty-state">
          <h3>{query ? 'No movies match your search' : 'No movies are currently listed'}</h3>
          {query && <button className="btn-outline mt-3" onClick={() => setSearchParams({})}>Clear Search</button>}
        </div>
      )}
    </div>
  );
}
