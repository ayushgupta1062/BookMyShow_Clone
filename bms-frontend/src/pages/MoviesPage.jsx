import { useSearchParams } from 'react-router-dom';
import useMovieCatalog from '../hooks/useMovieCatalog';
import CatalogStatus from '../components/CatalogStatus';
import MovieCard from '../components/MovieCard';
import './MoviesPage.css';

export default function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';
  const catalog = useMovieCatalog(search);
  const languages = [...new Set(catalog.movies.map(movie => movie.language).filter(Boolean))].sort();
  const language = searchParams.get('language') ?? '';
  const movies = catalog.movies.filter(movie => !language || movie.language === language);

  function submitSearch(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get('title').trim();
    setSearchParams(query ? { search: query } : {});
  }

  function filterLanguage(event) {
    const next = new URLSearchParams(searchParams);
    if (event.target.value) next.set('language', event.target.value);
    else next.delete('language');
    setSearchParams(next);
  }

  return (
    <main className="page movies-page container">
      <div className="page-header">
        <div>
          <h1 className="section-title">Browse movies</h1>
          <p className="section-subtitle">Find a title and see available showtimes.</p>
        </div>
        <form className="movies-search-form" onSubmit={submitSearch} role="search">
          <input key={search} type="search" name="title" aria-label="Movie title" placeholder="Search by title"
            className="input-field search-input" defaultValue={search} />
          <button type="submit" className="btn-primary search-btn">Search</button>
        </form>
      </div>
      {languages.length > 0 && (
        <div className="movie-filter">
          <label htmlFor="movie-language">Language</label>
          <select id="movie-language" className="input-field" value={language} onChange={filterLanguage}>
            <option value="">All languages</option>
            {languages.map(option => <option key={option}>{option}</option>)}
          </select>
        </div>
      )}
      {movies.length > 0 ? (
        <div className="movies-grid">
          {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      ) : (
        <CatalogStatus {...catalog}
          emptyMessage={search || language ? 'No movies match your filters.' : 'No movies are currently showing.'} />
      )}
      {(search || language) && <button className="btn-outline clear-filters" onClick={() => setSearchParams({})}>Clear filters</button>}
    </main>
  );
}
