import { useMemo } from "react";
import { computeTrendingScores } from "../../utils/trendingScore";

function TrendingCard({ news }) {
  const items = useMemo(() => {
    if (!Array.isArray(news) || news.length === 0) return [];
    return computeTrendingScores(news, 9);
  }, [news]);

  return (
    <div className="trending-card">
      <div className="trending-header">
        <h3>Trending Now</h3>
      </div>

      {items.length === 0 ? (
        <p className="trending-empty">No trending stories yet.</p>
      ) : (
        <ul>
          {items.map(({ item }, index) => (
            <li key={item.url || item.title || index} onClick={() => window.open(item.url || item.link, "_blank")}>
              <span className="trend-number">{index + 1}</span>
              <p>{item.title}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TrendingCard;
