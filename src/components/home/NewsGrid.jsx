import NewsCard from "./NewsCard";

function NewsGrid({ filteredNews, gridNews, loading }) {
  if (loading) {
    return (
      <section className="news-grid">
        <div className="news-loading">Loading news...</div>
      </section>
    );
  }

  if (gridNews.length === 0) {
    return (
      <section className="news-grid">
        <h2>No news available.</h2>
      </section>
    );
  }

  return (
    <section className="news-grid">
      {gridNews.map((item) => (
        <NewsCard key={item.url || item.title} item={item} />
      ))}
    </section>
  );
}

export default NewsGrid;