import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaGlobeAsia, FaFootballBall, FaExclamationTriangle,
  FaGraduationCap, FaUsers, FaFilm, FaBriefcase, FaHeart, FaEllipsisH,
} from "react-icons/fa";

const CATEGORIES = [
  {
    key: "Nation", icon: FaGlobeAsia, className: "nation", trendClass: "trend-nation",
    title: "Nation News", subtitle: "Nation", trendLabel: "Headlines",
    description: "Major national developments, government updates, and stories shaping the country.",
    brief: "Major national developments and government updates.",
    badge: "HEADLINES",
    color: "linear-gradient(135deg,#2563eb,#1e3a8a)",
    articles: "124 Articles",
  },
  {
    key: "Community", icon: FaUsers, className: "community", trendClass: "trend-community",
    title: "Community News", subtitle: "Community", trendLabel: "Local Voices",
    description: "Neighborhood events, community initiatives, and stories that matter locally.",
    brief: "Neighborhood events and local stories.",
    badge: "LOCAL VOICES",
    color: "linear-gradient(135deg,#06b6d4,#0891b2)",
    articles: "27 Articles",
  },
  {
    key: "Crime", icon: FaExclamationTriangle, className: "crime", trendClass: "trend-crime",
    title: "Crime Alerts", subtitle: "Crime", trendLabel: "Safety Watch",
    description: "Crime reports, investigations, and public safety developments.",
    brief: "Crime reports and public safety updates.",
    badge: "SAFETY WATCH",
    color: "linear-gradient(135deg,#ef4444,#b91c1c)",
    articles: "33 Articles",
  },
  {
    key: "Education", icon: FaGraduationCap, className: "education", trendClass: "trend-education",
    title: "Education News", subtitle: "Education", trendLabel: "Learning News",
    description: "Updates from schools, academic institutions, and the education sector.",
    brief: "School and academic institution updates.",
    badge: "LEARNING NEWS",
    color: "linear-gradient(135deg,#f59e0b,#d97706)",
    articles: "51 Articles",
  },
  {
    key: "Sports", icon: FaFootballBall, className: "sports", trendClass: "trend-sports",
    title: "Sports News", subtitle: "Sports", trendLabel: "Game Day",
    description: "Match results, athlete highlights, tournaments, and sports coverage.",
    brief: "Match results, highlights, and sports coverage.",
    badge: "GAME DAY",
    color: "linear-gradient(135deg,#22c55e,#15803d)",
    articles: "89 Articles",
  },
  {
    key: "Entertainment", icon: FaFilm, className: "entertainment", trendClass: "trend-entertainment",
    title: "Entertainment News", subtitle: "Entertainment", trendLabel: "Pop Culture",
    description: "News from film, television, music, celebrities, and digital entertainment.",
    brief: "Film, TV, music, and celebrity news.",
    badge: "POP CULTURE",
    color: "linear-gradient(135deg,#ec4899,#be185d)",
    articles: "45 Articles",
  },
  {
    key: "Business", icon: FaBriefcase, className: "business", trendClass: "trend-business",
    title: "Business News", subtitle: "Business", trendLabel: "Market Watch",
    description: "Business trends, economic developments, and industry insights.",
    brief: "Business trends and economic developments.",
    badge: "MARKET WATCH",
    color: "linear-gradient(135deg,#14b8a6,#0d9488)",
    articles: "38 Articles",
  },
  {
    key: "Lifestyle", icon: FaHeart, className: "lifestyle", trendClass: "trend-lifestyle",
    title: "Lifestyle News", subtitle: "Lifestyle", trendLabel: "Daily Living",
    description: "Topics on health, fashion, travel, food, and modern lifestyles.",
    brief: "Health, fashion, travel, and food topics.",
    badge: "DAILY LIVING",
    color: "linear-gradient(135deg,#f97316,#ea580c)",
    articles: "36 Articles",
  },
  {
    key: "More", icon: FaEllipsisH, className: "more", trendClass: "trend-more",
    title: "More News", subtitle: "More", trendLabel: "Mixed Topics",
    description: "Additional stories and updates that don't fit a specific category.",
    brief: "Stories that don't fit a specific category.",
    badge: "MIXED TOPICS",
    color: "linear-gradient(135deg,#64748b,#475569)",
    articles: "42 Articles",
  },
];

function CategoriesPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(CATEGORIES[0]);

  return (
    <section className="categories-page">
      <div className="categories-header">
        <h1>Categories</h1>
        <p>Browse news by category.</p>
        <div className="categories-stats">
          <span>9 Categories</span>
          <span>366 Total Articles</span>
        </div>
      </div>

      <div className="featured-category" style={{ background: selected.color }}>
        <div className="featured-content">
          <span className="featured-badge">{selected.badge}</span>
          <h2>{selected.title}</h2>
          <p>{selected.description}</p>
          <button onClick={() => navigate(`/categories/${selected.key}`)}>Explore Now</button>
        </div>
      </div>

      <div className="category-live-stats">
        {[
          { value: "1.2K", label: "Readers Online" },
          { value: "86", label: "Articles Today" },
          { value: "14", label: "Trending Topics" },
          { value: "24/7", label: "Live Updates" },
        ].map((stat) => (
          <div className="live-stat-card" key={stat.label}>
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="categories-grid">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = selected.title === cat.title;
          return (
            <div
              key={cat.key}
              className={`category-box ${cat.className} ${isActive ? "active-category" : ""}`}
              onClick={() => setSelected(cat)}
            >
              <div className="category-icon-wrap">
                <Icon />
              </div>
              <h3>{cat.subtitle}</h3>
              <div className={`category-trend ${cat.trendClass}`}>{cat.trendLabel}</div>
              <p>{cat.brief}</p>
              <span>{cat.articles}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default CategoriesPage;
