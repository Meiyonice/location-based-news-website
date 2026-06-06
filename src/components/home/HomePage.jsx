import { useMemo, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCategory, toggleSortOrder, selectCategory, selectCountryCode } from "../../store/slices/appSlice";
import { setCurrentPage, selectTopStory, selectArticles, selectLoading, selectError, selectCurrentPage, selectTotalArticles } from "../../store/slices/newsSlice";
import { fetchNews } from "../../services/newsApi";
import { useFilteredNews } from "../../utils/useFilteredNews";
import { matchesCategory } from "../../utils/categoryFilter";
import HeroSection from "./HeroSection";
import WeatherCard from "./WeatherCard";
import TrendingCard from "./TrendingCard";
import Filters from "./Filters";
import NewsGrid from "./NewsGrid";
import Pagination from "./Pagination";
import { FaArrowUpWideShort, FaArrowDownWideShort } from "react-icons/fa6";

function HomePage() {
  const dispatch = useDispatch();
  const totalArticles = useSelector(selectTotalArticles);
  const error = useSelector(selectError);
  const loading = useSelector(selectLoading);
  const currentPage = useSelector(selectCurrentPage);
  const news = useSelector(selectArticles);
  const category = useSelector(selectCategory);
  const topStory = useSelector(selectTopStory);
  const trendingArticles = useSelector((state) => state.news.trendingArticles);
  const sortOrder = useSelector((state) => state.app.sortOrder);
  const weather = useSelector((state) => state.weather.data);
  const location = useSelector((state) => state.app.location);

  const filteredNews = useFilteredNews(sortOrder);

  const heroNews = topStory || filteredNews[0] || null;
  const heroBadge = heroNews?.title?.toLowerCase().includes("breaking")
    ? "BREAKING"
    : (heroNews ? "TOP STORY" : "RECENT");

  const dedupKey = (item) => {
    const url = item.url || item.link || "";
    const title = (item.title || "").toLowerCase().replace(/\s+/g, " ").trim();
    return url ? `${url}__${title.slice(0, 80)}` : title;
  };

  const gridNews = useMemo(() => {
    const map = new Map();
    const addIfNew = (item) => {
      if (!item) return;
      const key = dedupKey(item);
      if (key && !map.has(key)) map.set(key, item);
    };
    filteredNews.forEach(addIfNew);
    if (currentPage === 1) {
      trendingArticles.filter((item) => matchesCategory(item, category)).forEach(addIfNew);
      if (topStory && matchesCategory(topStory, category)) addIfNew(topStory);
    }
    return Array.from(map.values());
  }, [currentPage, topStory, trendingArticles, filteredNews, category]);

  useEffect(() => {
    const prevPage = prevRef.current;
    if (prevPage !== currentPage) {
      const el = document.querySelector(".section-header-row");
      if (el) {
        window.__programmaticScroll = true;
        const topbar = document.querySelector(".topbar");
        const offset = topbar ? topbar.offsetHeight + 12 : 20;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
        setTimeout(() => { window.__programmaticScroll = false; }, 700);
      }
      prevRef.current = currentPage;
    }
  }, [currentPage]);

  const prevRef = useRef(currentPage);
  const countryCode = useSelector(selectCountryCode);

  useEffect(() => {
    if (loading || !Array.isArray(news) || news.length === 0) return;
    const nextPage = currentPage + 1;
    const pageSize = 9;
    if (totalArticles > 0 && (currentPage * pageSize) >= totalArticles) return;
    const timer = setTimeout(() => {
      fetchNews(location, nextPage, countryCode).catch(() => {});
    }, 300);
    return () => clearTimeout(timer);
  }, [currentPage, loading, news, location, countryCode, totalArticles]);

  return (
    <>
      <div className="hero-section">
        <HeroSection heroNews={heroNews} badge={heroBadge} />
        <div className="widgets">
          <WeatherCard weather={weather} location={location} />
          <TrendingCard news={trendingArticles} />
        </div>
      </div>

      <div className="section-header-row">
        <h2 className="section-title">Latest News</h2>
        <button
          className="sort-toggle"
          onClick={() => dispatch(toggleSortOrder())}
          title={`Sort by ${sortOrder === "newest" ? "oldest" : "newest"} first`}
        >
          {sortOrder === "newest" ? <FaArrowDownWideShort /> : <FaArrowUpWideShort />}
          <span>{sortOrder === "newest" ? "Newest" : "Oldest"}</span>
        </button>
      </div>

      <Filters category={category} setCategory={(val) => dispatch(setCategory(val))} />

      {error && !loading && <p className="news-error">{error}</p>}

      <NewsGrid filteredNews={filteredNews} gridNews={gridNews} loading={loading} />

      <Pagination currentPage={currentPage} setCurrentPage={(page) => dispatch(setCurrentPage(page))} totalArticles={totalArticles} hasArticles={loading || filteredNews.length > 0} />
    </>
  );
}

export default HomePage;