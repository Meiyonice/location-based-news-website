import { useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addFavorite, removeFavorite } from "../../store/slices/favoritesSlice";
import { getDisplayCategories } from "../../utils/categoryFilter";
import { computeTrendingScores } from "../../utils/trendingScore";
import { FaBookmark } from "react-icons/fa";

function TrendingPage() {
  const dispatch = useDispatch();
  const trendingArticles = useSelector((state) => state.news.trendingArticles);
  const favoriteItems = useSelector((state) => state.favorites.items);

  const trendingNews = useMemo(() => {
    if (!Array.isArray(trendingArticles) || trendingArticles.length === 0) return [];
    return computeTrendingScores(trendingArticles, 10);
  }, [trendingArticles]);

  if (trendingNews.length === 0) {
    return (
      <section className="trending-page">
        <div className="trending-page-header">
          <h2>Trending Topics</h2>
          <p>Most talked-about stories right now in your area — ranked by keyword frequency.</p>
        </div>
        <p className="empty-state">No trending news available for this location.</p>
      </section>
    );
  }

  return (
    <section className="trending-page">
      <div className="trending-page-header">
        <h2>Trending Topics</h2>
        <p>Most talked-about stories right now in your area — ranked by keyword frequency.</p>
      </div>

      <div className="trending-page-grid">
        {trendingNews.map(({ item, score }, index) => {
          const itemUrl = item.url || item.link || item.title;
          const isFavorited = favoriteItems.some((fav) => fav.url === itemUrl || fav.title === item.title);
          const toggleFavorite = (e) => {
            e.stopPropagation();
            if (isFavorited) dispatch(removeFavorite(itemUrl));
            else dispatch(addFavorite(item));
          };
          return (
            <div
              key={index}
              className="trending-page-card"
              onClick={() => window.open(item.url || item.link, "_blank")}
            >
              <div className="trend-rank">#{index + 1}</div>
              {score > 0 && <div className="trending-badge">● TRENDING</div>}

              <img
                src={item.image || "https://placehold.co/600x400"}
                alt={item.title}
                onError={(event) => {
                  event.currentTarget.src = "https://placehold.co/600x400?text=No+Image";
                }}
              />

              <div className="trending-page-content">
                <div className="trend-categories">
                  {getDisplayCategories(item).slice(0, 3).map((cat, i) => (
                    <span key={cat} className={`trend-category${i > 0 ? " trend-category-secondary" : ""}`}>{cat}</span>
                  ))}
                </div>
                <h3>{item.title}</h3>
                <div className="trend-footer">
                  <div className="trend-footer-left">
                    <span className="news-source">{item.source_name || item.source || "Unknown"}</span>
                    <span className="news-date">
                      {item.publish_date
                        ? new Date(item.publish_date).toLocaleDateString()
                        : "Latest News"}
                    </span>
                  </div>
                  <button
                    className={`trend-bookmark-btn ${isFavorited ? "saved" : ""}`}
                    onClick={toggleFavorite}
                    aria-label={isFavorited ? "Remove from bookmarks" : "Add to bookmarks"}
                  >
                    <FaBookmark className={`trend-bookmark ${isFavorited ? "saved" : ""}`} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default TrendingPage;
