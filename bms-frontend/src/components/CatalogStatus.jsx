export default function CatalogStatus({ loading, waking, error, retry, emptyMessage }) {
  if (loading) {
    return (
      <div role="status" className="catalog-status">
        <span className="catalog-spinner" aria-hidden="true" />
        <p>{waking ? 'The free hosting service is starting up. This can take about a minute.' : 'Loading movies…'}</p>
      </div>
    );
  }
  if (error) {
    return (
      <div role="alert" className="catalog-status">
        <h3>The movie catalog is temporarily unavailable.</h3>
        <button className="btn-outline" onClick={retry}>Try again</button>
      </div>
    );
  }
  return <p className="catalog-status">{emptyMessage}</p>;
}
