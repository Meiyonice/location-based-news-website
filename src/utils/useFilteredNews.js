import { useMemo } from "react";
import { useSelector } from "react-redux";
import { selectSearchInput, selectCategory } from "../store/slices/appSlice";
import { selectArticles } from "../store/slices/newsSlice";
import { matchesCategory } from "./categoryFilter";

export function useFilteredNews(sortOrder) {
  const news = useSelector(selectArticles);
  const searchQuery = useSelector(selectSearchInput);
  const category = useSelector(selectCategory);

  return useMemo(() => {
    if (!Array.isArray(news)) return [];
    const normalizedSearch = searchQuery.trim().toLowerCase();
    let filtered = news.filter((item) => {
      if (!matchesCategory(item, category)) return false;
      if (normalizedSearch === "") return true;
      const searchable = [item.title, item.description, item.summary, item.text, item.content, item._enrichedText]
        .filter(Boolean).map((s) => s.toLowerCase()).join(" ");
      return searchable.includes(normalizedSearch);
    });
    filtered = [...filtered].sort((a, b) => {
      const dateA = new Date(a.pubDate || a.publish_date || 0);
      const dateB = new Date(b.pubDate || b.publish_date || 0);
      return sortOrder === "oldest" ? dateA - dateB : dateB - dateA;
    });
    return filtered;
  }, [news, searchQuery, category, sortOrder]);
}
