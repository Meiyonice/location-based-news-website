import { useMemo, useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { matchesCategory } from "../../utils/categoryFilter";
import { FaGlobeAsia, FaFootballBall, FaExclamationTriangle, FaGraduationCap, FaUsers, FaFilm, FaBriefcase, FaHeart, FaEllipsisH } from "react-icons/fa";
import { FaArrowUpWideShort, FaArrowDownWideShort } from "react-icons/fa6";
import NewsCard from "../home/NewsCard";
import Pagination from "../home/Pagination";

const CATEGORY_CONFIG = {
  Nation: {
    icon: FaGlobeAsia, badge: "HEADLINES", title: "Nation",
    description: "Major national developments, government updates, and stories shaping the country.",
    colors: { badge: "#2563eb", tag: "#2563eb", readmore: "#2563eb", icon: "linear-gradient(135deg, #2563eb, #1d4ed8)" },
  },
  Community: {
    icon: FaUsers, badge: "LOCAL VOICES", title: "Community",
    description: "Neighborhood events, community initiatives, and stories that matter locally.",
    colors: { badge: "#06b6d4", tag: "#06b6d4", readmore: "#06b6d4", icon: "linear-gradient(135deg, #06b6d4, #0891b2)" },
  },
  Crime: {
    icon: FaExclamationTriangle, badge: "SAFETY WATCH", title: "Crime",
    description: "Crime reports, investigations, and public safety developments.",
    colors: { badge: "#ef4444", tag: "#ef4444", readmore: "#ef4444", icon: "linear-gradient(135deg, #ef4444, #dc2626)" },
  },
  Education: {
    icon: FaGraduationCap, badge: "LEARNING NEWS", title: "Education",
    description: "Updates from schools, academic institutions, and the education sector.",
    colors: { badge: "#f59e0b", tag: "#f59e0b", readmore: "#f59e0b", icon: "linear-gradient(135deg, #f59e0b, #ea580c)" },
  },
  Sports: {
    icon: FaFootballBall, badge: "GAME DAY", title: "Sports",
    description: "Match results, athlete highlights, tournaments, and sports coverage.",
    colors: { badge: "#22c55e", tag: "#22c55e", readmore: "#22c55e", icon: "linear-gradient(135deg, #22c55e, #16a34a)" },
  },
  Entertainment: {
    icon: FaFilm, badge: "POP CULTURE", title: "Entertainment",
    description: "News from film, television, music, celebrities, and digital entertainment.",
    colors: { badge: "#ec4899", tag: "#ec4899", readmore: "#ec4899", icon: "linear-gradient(135deg, #ec4899, #be185d)" },
  },
  Business: {
    icon: FaBriefcase, badge: "MARKET WATCH", title: "Business",
    description: "Business trends, economic developments, and industry insights.",
    colors: { badge: "#14b8a6", tag: "#14b8a6", readmore: "#14b8a6", icon: "linear-gradient(135deg, #14b8a6, #0d9488)" },
  },
  Lifestyle: {
    icon: FaHeart, badge: "DAILY LIVING", title: "Lifestyle",
    description: "Topics on health, fashion, travel, food, and modern lifestyles.",
    colors: { badge: "#f97316", tag: "#f97316", readmore: "#f97316", icon: "linear-gradient(135deg, #f97316, #ea580c)" },
  },
  More: {
    icon: FaEllipsisH, badge: "MIXED TOPICS", title: "More",
    description: "Additional stories and updates that don't fit a specific category.",
    colors: { badge: "#64748b", tag: "#64748b", readmore: "#64748b", icon: "linear-gradient(135deg, #64748b, #475569)" },
  },
};

function sortByDate(arr, order) {
  if (order === "newest") return arr;
  return [...arr].sort((a, b) => {
    const dateA = a.pubDate || a.publish_date || "";
    const dateB = b.pubDate || b.publish_date || "";
    return String(dateA).localeCompare(String(dateB));
  });
}

function CategoryPage() {
  const { category: rawCategory } = useParams();
  const news = useSelector((state) => state.news.articles);
  const [sortOrder, setSortOrder] = useState("newest");
  const [page, setPage] = useState(1);
  const pageSize = 9;
  const prevCategory = useRef("");

  const handleSort = () => {
    setSortOrder(sortOrder === "newest" ? "oldest" : "newest");
    setPage(1);
  };

  const category = Object.keys(CATEGORY_CONFIG).find(
    (key) => key.toLowerCase() === rawCategory?.toLowerCase()
  ) || rawCategory;

  const config = CATEGORY_CONFIG[category];

  const filtered = useMemo(() => {
    if (!CATEGORY_CONFIG[category]) return [];
    return Array.isArray(news)
      ? news.filter((item) => matchesCategory(item, category))
      : [];
  }, [news, category]);

  useEffect(() => {
    if (prevCategory.current && prevCategory.current !== category) {
      setPage(1);
    }
    prevCategory.current = category;
  }, [category]);

  const items = useMemo(() => {
    const sorted = sortByDate(filtered, sortOrder);
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [filtered, sortOrder, page]);

  if (!config || !category) return null;

  const Icon = config.icon;
  const prefix = category.toLowerCase();

  if (items.length === 0) {
    return (
      <section className={`${prefix}-page`}>
        <div className={`${prefix}-header`}>
          <div>
            <span className={`${prefix}-badge`}>{config.badge}</span>
            <h1>{config.title}</h1>
            <p>{config.description}</p>
          </div>
          <div className={`${prefix}-header-icon`} style={{ background: config.colors.icon }}>
            <Icon />
          </div>
        </div>
        <p className="empty-state">No {category.toLowerCase()} news available for this location.</p>
      </section>
    );
  }

  return (
    <section className={`${prefix}-page`}>
      <div className={`${prefix}-header`}>
        <div>
          <span className={`${prefix}-badge`}>{config.badge}</span>
          <h1>{config.title}</h1>
          <p>{config.description}</p>
        </div>
        <div className={`${prefix}-header-icon`} style={{ background: config.colors.icon }}>
          <Icon />
        </div>
      </div>
      <div className="section-header-row">
        <div></div>
        <button
          className="sort-toggle"
          onClick={handleSort}
          title={`Sort by ${sortOrder === "newest" ? "oldest" : "newest"} first`}
        >
          {sortOrder === "newest" ? <FaArrowDownWideShort /> : <FaArrowUpWideShort />}
          <span>{sortOrder === "newest" ? "Newest" : "Oldest"}</span>
        </button>
      </div>
      <div className={`${prefix}-grid`}>
        {items.map((item, index) => (
          <NewsCard key={index} item={item} pageCategory={category} />
        ))}
      </div>
      <Pagination currentPage={page} setCurrentPage={setPage} totalArticles={filtered.length} pageSize={pageSize} />
    </section>
  );
}

export default CategoryPage;
