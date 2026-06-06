const API_KEY = process.env.REACT_APP_NEWS_API_KEY;
const FALLBACK_API_KEY = process.env.REACT_APP_FALLBACK_NEWS_KEY;
const FALLBACK_BASE = "https://newsdata.io/api/1/latest";
const BASE_URL = "https://api.worldnewsapi.com/search-news";
const FALLBACK_NEWS_IMAGE = "https://placehold.co/1200x675?text=No+Image";
const PAGE_SIZE = 9;

const paginationCache = new Map();
const CACHE_TTL = 5 * 60 * 1000;

const normalizeQuery = (value) => String(value || "").trim().replace(/\s+/g, " ");
const getQueryCacheKey = (query, country) => {
  const q = normalizeQuery(query).toLowerCase();
  return country ? `${q}__${country}` : q;
};

const getPaginationState = (queryKey) => {
  const now = Date.now();
  const entry = paginationCache.get(queryKey);
  if (entry && now - entry.createdAt > CACHE_TTL) {
    paginationCache.delete(queryKey);
  } else if (entry) {
    return entry;
  }
  const state = {
    pages: new Map(),
    offsets: new Map(),
    totalArticles: 0,
    createdAt: now,
  };
  paginationCache.set(queryKey, state);
  return state;
};

const buildRequestUrl = (query, offset, country) => {
  const params = new URLSearchParams({
    language: "en",
    number: String(PAGE_SIZE),
  });

  if (offset > 0) params.set("offset", String(offset));

  const normalizedQuery = normalizeQuery(query);
  if (normalizedQuery) params.set("text", normalizedQuery);

  if (country) params.set("source-countries", country);

  return `${BASE_URL}?${params.toString()}`;
};

const buildFallbackUrl = (query, page, country) => {
  const params = new URLSearchParams({
    apikey: FALLBACK_API_KEY,
    language: "en",
    size: String(PAGE_SIZE),
  });

  const normalizedQuery = normalizeQuery(query);
  if (normalizedQuery) params.set("q", normalizedQuery);

  if (country) params.set("country", country);

  if (page > 1) params.set("page", String(page));

  return `${FALLBACK_BASE}?${params.toString()}`;
};

const extractArticles = (data) => (Array.isArray(data?.news) ? data.news : []);
const extractFallbackArticles = (data) => (Array.isArray(data?.results) ? data.results : []);

const isValidHttpUrl = (value) => {
  if (typeof value !== "string" || value.trim() === "") return false;
  try { const p = new URL(value.trim()); return p.protocol === "http:" || p.protocol === "https:"; }
  catch { return false; }
};

const extractSourceName = (article) => {
  if (!article || typeof article !== "object") return "News Source";
  const name = article?.source_id || article?.source_name || article?.source?.name || article?.source || article?.creator?.[0];
  if (name && typeof name === "string") return name;
  if (name && typeof name !== "string") return String(name);
  try {
    const url = article?.url || article?.link || "";
    if (!url || typeof url !== "string") return "News Source";
    const host = new URL(url).hostname;
    return host.startsWith("www.") ? host.slice(4) : host;
  } catch { return "News Source"; }
};

const normalizeFallbackArticle = (article) => {
  const rawImage = article?.image_url || article?.image || article?.urlToImage || article?.thumbnail;
  const image = isValidHttpUrl(rawImage) ? rawImage : FALLBACK_NEWS_IMAGE;
  const url = article?.link || article?.url || null;
  const publishDate = article?.pubDate || article?.publish_date || article?.publishedAt || null;
  return {
    ...article,
    image,
    image_url: image,
    link: url,
    url,
    description: article?.description || "No description available.",
    publish_date: publishDate,
    pubDate: publishDate,
    category: article?.category ? normalizeCategories(article.category) : [],
    source: extractSourceName(article),
    source_name: extractSourceName(article),
    creator: article?.creator || [],
  };
};

const normalizeCategories = (raw) => {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string") return raw.split(",").map((c) => c.trim()).filter(Boolean);
  return [];
};

const normalizeArticle = (article) => {
  const rawImage = article?.image || article?.image_url || article?.urlToImage || article?.thumbnail;
  const image = isValidHttpUrl(rawImage) ? rawImage : FALLBACK_NEWS_IMAGE;
  const url = article?.url || article?.link || article?.source_url || null;
  const publishDate = article?.publish_date || article?.pubDate || article?.publishedAt || null;

  return {
    ...article,
    image,
    image_url: image,
    link: url,
    url,
    description: article?.summary || article?.description || "No description available.",
    publish_date: publishDate,
    pubDate: publishDate,
    publishedAt: publishDate,
    category: article?.category ? normalizeCategories(article.category) : [],
    source: extractSourceName(article),
    source_name: extractSourceName(article),
    source_country: article?.source_country || "",
    creator: article?.authors || article?.creator || [],
  };
};

const isRateLimited = (response, data) => {
  if (response.status === 429) return true;
  const msg = (data?.message || data?.error || "").toLowerCase();
  return msg.includes("rate") || msg.includes("limit") || msg.includes("429");
};

const isFallbackExhausted = (response, data) => {
  if (response.status === 429) return true;
  const msg = (data?.message || data?.error || "").toLowerCase();
  return msg.includes("rate") || msg.includes("limit") || msg.includes("quota") || msg.includes("429");
};

const fetchFallbackPage = async (query, page, country) => {
  const url = buildFallbackUrl(query, page, country);
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok || data?.status === "error") {
      const exhausted = isFallbackExhausted(response, data);
      console.warn("Fallback API error:", data?.message || "Unknown");
      return { articles: [], totalArticles: 0, fallbackExhausted: exhausted, sourceType: "fallback" };
    }
    const articles = extractFallbackArticles(data);
    return { articles, totalArticles: data?.totalResults || articles.length, fallbackExhausted: false, sourceType: "fallback" };
  } catch (error) {
    console.error("Fallback API error:", error);
    return { articles: [], totalArticles: 0, fallbackExhausted: false, sourceType: "fallback" };
  }
};

const fetchNewsPage = async (query, offset, country, pageNumber) => {
  const url = buildRequestUrl(query, offset, country);

  if (!API_KEY) {
    console.warn("REACT_APP_NEWS_API_KEY missing — using NewsData.io fallback");
    const fb = await fetchFallbackPage(query, pageNumber, country);
    return { ...fb, rateLimited: false, sourceType: "fallback" };
  }

  const response = await fetch(url, { headers: { "X-API-KEY": API_KEY } });
  const data = await response.json();

  if (!response.ok) {
    if (isRateLimited(response, data)) {
      console.warn("World News API rate limited — falling back to NewsData.io");
      const fb = await fetchFallbackPage(query, pageNumber, country);
      return { ...fb, rateLimited: true, sourceType: "fallback" };
    }
    throw new Error(data?.message || "Request failed");
  }

  return {
    articles: extractArticles(data),
    totalArticles: data?.total_available || data?.available || extractArticles(data).length,
    rateLimited: false,
    fallbackExhausted: false,
    sourceType: "primary",
  };
};

const fetchAndStorePage = async (state, query, pageNumber, offset, country) => {
  const { articles, totalArticles, rateLimited, fallbackExhausted, sourceType } = await fetchNewsPage(query, offset, country, pageNumber);
  const normalize = sourceType === "fallback" ? normalizeFallbackArticle : normalizeArticle;
  const normalizedArticles = (articles || []).map((article) => normalize(article));

  state.pages.set(pageNumber, normalizedArticles);
  state.offsets.set(pageNumber, offset);
  state.totalArticles = Math.max(state.totalArticles, totalArticles || 0);

  return { articles: normalizedArticles, totalArticles: state.totalArticles, rateLimited: !!rateLimited, fallbackExhausted: !!fallbackExhausted };
};

export const fetchNews = async (location, page = 1, country) => {
  const normalizedPage = Number.isFinite(page) ? Math.max(1, page) : 1;
  const normalizedQuery = normalizeQuery(location);
  const normalizedCountry = typeof country === "string" ? country.trim().toLowerCase() : "";
  const queryKey = getQueryCacheKey(normalizedQuery, normalizedCountry);
  const state = getPaginationState(queryKey);

  try {
    if (normalizedPage === 1) {
      if (state.pages.has(1)) {
        return { articles: state.pages.get(1), totalArticles: state.totalArticles, rateLimited: false, fallbackExhausted: false };
      }
      state.pages.clear();
      state.offsets.clear();
      state.totalArticles = 0;
      return await fetchAndStorePage(state, normalizedQuery, 1, 0, normalizedCountry);
    }

    if (state.pages.has(normalizedPage)) {
      return { articles: state.pages.get(normalizedPage), totalArticles: state.totalArticles, rateLimited: false, fallbackExhausted: false };
    }

    if (state.pages.size === 0) {
      await fetchAndStorePage(state, normalizedQuery, 1, 0, normalizedCountry);
    }

    let currentPage = Math.max(...state.pages.keys());

    while (currentPage < normalizedPage) {
      currentPage += 1;
      const offset = (currentPage - 1) * PAGE_SIZE;
      await fetchAndStorePage(state, normalizedQuery, currentPage, offset, normalizedCountry);
    }

    return {
      articles: state.pages.get(normalizedPage) || [],
      totalArticles: state.totalArticles,
      rateLimited: false,
      fallbackExhausted: false,
    };
  } catch (error) {
    console.error("News API Error:", error);
    return { articles: [], totalArticles: 0, rateLimited: false, fallbackExhausted: false };
  }
};