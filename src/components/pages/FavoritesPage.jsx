import { useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFavorite } from "../../store/slices/favoritesSlice";
import { FaBookmark, FaExternalLinkAlt, FaTrash } from "react-icons/fa";
import { FaArrowUpWideShort, FaArrowDownWideShort } from "react-icons/fa6";
import { getDisplayCategory } from "../../utils/categoryFilter";

function sortByDate(arr, order) {
  if (order === "newest" || arr.length === 0) return arr;
  return [...arr].sort((a, b) => {
    const dateA = new Date(a.pubDate || a.publish_date || 0).getTime();
    const dateB = new Date(b.pubDate || b.publish_date || 0).getTime();
    return dateA - dateB;
  });
}

function FavoritesPage() {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);
  const [sortOrder, setSortOrder] = useState("newest");

  const sorted = useMemo(() => sortByDate(favorites, sortOrder), [favorites, sortOrder]);

  return (
    <section className="favorites-page">
      <div className="favorites-header">
        <div>
          <span className="favorites-badge">SAVED ARTICLES</span>
          <h1>Favorites</h1>
          <p>Quickly access your bookmarked news and saved stories.</p>
        </div>
        <div className="favorites-icon">
          <FaBookmark />
        </div>
      </div>

      {favorites.length > 0 && (
        <div className="section-header-row">
          <div></div>
          <button
            className="sort-toggle"
            onClick={() => setSortOrder(sortOrder === "newest" ? "oldest" : "newest")}
            title={`Sort by ${sortOrder === "newest" ? "oldest" : "newest"} first`}
          >
            {sortOrder === "newest" ? <FaArrowDownWideShort /> : <FaArrowUpWideShort />}
            <span>{sortOrder === "newest" ? "Newest" : "Oldest"}</span>
          </button>
        </div>
      )}

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <FaBookmark />
          <h2>No saved articles yet</h2>
          <p>Bookmark articles to see them here.</p>
        </div>
      ) : (
        <div className="favorites-grid">
          {sorted.map((item, index) => (
            <div key={index} className="favorite-card">
              <div className="favorite-image">
                <img
                  src={item.image || "https://placehold.co/600x400"}
                  alt={item.title}
                  onError={(event) => {
                    event.currentTarget.src = "https://placehold.co/600x400?text=No+Image";
                  }}
                />
                <span className="favorite-tag">{getDisplayCategory(item)}</span>
              </div>

              <div className="favorite-content">
                <h3>{item.title}</h3>
                <p>{item.description || "Latest news updates and headlines."}</p>

                <div className="favorite-footer">
                  <div className="favorite-footer-left">
                    <span className="news-source">{item.source_name || item.source || "Unknown"}</span>
                    <span className="news-date">
                      {item.publish_date
                        ? new Date(item.publish_date).toLocaleDateString()
                        : "Latest News"}
                    </span>
                  </div>

                  <div className="favorite-actions">
                    <button className="favorite-open" onClick={() => window.open(item.url || item.link, "_blank")} aria-label="Open article">
                      <FaExternalLinkAlt />
                    </button>

                    <button className="favorite-remove" onClick={() => dispatch(removeFavorite(item.url || item.link || item.title))} aria-label="Remove from favorites">
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default FavoritesPage;
