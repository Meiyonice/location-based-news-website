import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../../store/slices/favoritesSlice";
import { FaBookmark } from "react-icons/fa";
import { getDisplayCategory } from "../../utils/categoryFilter";

function NewsCard({ item, pageCategory }) {
  const dispatch = useDispatch();
  const favoriteItems = useSelector((state) => state.favorites.items);
  const itemUrl = item.url || item.link || item.title;
  const isFavorited = favoriteItems.some((fav) => fav.url === itemUrl || fav.title === item.title);

  const toggleFavorite = (e) => {
    e.stopPropagation();
    if (isFavorited) {
      dispatch(removeFavorite(itemUrl));
    } else {
      dispatch(addFavorite(item));
    }
  };

  return (
    <div
      className="news-card"
      onClick={() => window.open(item.url || item.link, "_blank")}
      style={{ cursor: "pointer" }}
    >
      <img
        src={item.image || "https://placehold.co/400x300?text=No+Image"}
        alt={item.title}
        onError={(event) => {
          event.currentTarget.src = "https://placehold.co/400x300?text=No+Image";
        }}
      />

      <div className="news-content">
        <span className="news-tag">{pageCategory || getDisplayCategory(item)}</span>

        <h3>{item.title}</h3>

        <div className="news-footer">
          <div className="news-footer-left">
            <span className="news-source">{item.source_name || item.source || "Unknown"}</span>
            <span className="news-date">
              {item.publish_date
                ? new Date(item.publish_date).toLocaleDateString()
                : "Latest News"}
            </span>
          </div>
          <button className={`news-bookmark-btn ${isFavorited ? "saved" : ""}`} onClick={toggleFavorite} aria-label={isFavorited ? "Remove from bookmarks" : "Add to bookmarks"}>
            <FaBookmark className={`news-bookmark ${isFavorited ? "saved" : ""}`} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewsCard;
