import { useMemo } from "react";
import { useSelector } from "react-redux";
import { selectSearchInput, selectCategory } from "../store/slices/appSlice";
import { selectArticles } from "../store/slices/newsSlice";
import { matchesCategory } from "./categoryFilter";

function dedupKey(item) {
  const url = item.url || item.link || "";
  const title = (item.title || "").toLowerCase().replace(/\s+/g, " ").trim();
  return url ? `${url}__${title.slice(0, 80)}` : title;
}

export function useFilteredNews(sortOrder) {
  const news = useSelector(selectArticles);
  const searchQuery = useSelector(selectSearchInput);
  const category = useSelector(selectCategory);

  return useMemo(() => {
    if (!Array.isArray(news)) return [];
    const normalizedSearch = searchQuery.trim().toLowerCase();
    const seen = new Set();
    const filtered = [];
    for (const item of news) {
      if (!matchesCategory(item, category)) continue;
      if (normalizedSearch) {
        const searchable = [item.title, item.description, item.summary, item.text, item.content, item._enrichedText]
          .filter(Boolean).map((s) => s.toLowerCase()).join(" ");
        if (!searchable.includes(normalizedSearch)) continue;
      }
      const key = dedupKey(item);
      if (seen.has(key)) continue;
      seen.add(key);
      filtered.push(item);
    }
    return filtered.sort((a, b) => {
      const dateA = new Date(a.pubDate || a.publish_date || 0);
      const dateB = new Date(b.pubDate || b.publish_date || 0);
      return sortOrder === "oldest" ? dateA - dateB : dateB - dateA;
    });
  }, [news, searchQuery, category, sortOrder]);
}
