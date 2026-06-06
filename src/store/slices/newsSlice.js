import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchNews as fetchNewsApi } from "../../services/newsApi";
import { computeHeadlineScore } from "../../utils/trendingScore";

export const fetchNewsByLocation = createAsyncThunk(
  "news/fetchByLocation",
  async ({ location, page, country }) => {
    const result = await fetchNewsApi(location, page, country);
    return {
      articles: result.articles,
      totalArticles: result.totalArticles,
      page,
      rateLimited: result.rateLimited,
      fallbackExhausted: result.fallbackExhausted,
    };
  },
);

const newsSlice = createSlice({
  name: "news",
      initialState: {
    articles: [],
    totalArticles: 0,
    loading: true,
    error: null,
    currentPage: 1,
    apiAlert: null,
    trendingArticles: [],
    topStory: null,
    _alertPrimaryShown: false,
    _alertFallbackShown: false,
    _alertBackupExhausted: false,
  },
  reducers: {
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    clearApiAlert(state) {
      state.apiAlert = null;
    },
    clearTopStory(state) {
      state.topStory = null;
    },
    setArticleEnrichment(state, action) {
      const { url, enrichedText, enrichedLocation, enrichedEntities } = action.payload;
      const update = (arr) => {
        const idx = arr.findIndex((a) => (a.url || a.link) === url);
        if (idx !== -1) {
          arr[idx] = { ...arr[idx], _enrichedText: enrichedText, _enrichedLocation: enrichedLocation, _enrichedEntities: enrichedEntities };
        }
      };
      update(state.articles);
      update(state.trendingArticles);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNewsByLocation.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.articles = [];
        if (action.meta?.arg?.page === 1) {
          state.topStory = null;
          state.trendingArticles = [];
        }
      })
      .addCase(fetchNewsByLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = action.payload.articles;
        state.totalArticles = action.payload.totalArticles;
        if (action.payload.page === 1) {
          state.trendingArticles = [...action.payload.articles];
          const articles = action.payload.articles || [];
          let best = null;
          let bestScore = -1;
          for (const a of articles) {
            const score = computeHeadlineScore(a);
            if (score > bestScore) { bestScore = score; best = a; }
          }
          state.topStory = best || articles[0] || null;
        } else {
          const existing = new Map();
          (state.trendingArticles || []).forEach((a) => {
            const k = a.url || a.link || a.title;
            if (k) existing.set(k, a);
          });
          (action.payload.articles || []).forEach((a) => {
            const k = a.url || a.link || a.title;
            if (k && !existing.has(k)) existing.set(k, a);
          });
          state.trendingArticles = Array.from(existing.values());
        }
        if (action.payload.rateLimited && !state._alertPrimaryShown) {
          state.apiAlert = "Primary news API rate limit reached — using backup feed.";
          state._alertPrimaryShown = true;
        }
        if (action.payload.fallbackExhausted && !state._alertBackupExhausted) {
          state.apiAlert = "Backup news API rate limit reached — no news available. Check your API keys or try again later.";
          state._alertBackupExhausted = true;
        }
      })
      .addCase(fetchNewsByLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        if (!state._alertFallbackShown) {
          state.apiAlert = "News API unavailable — showing cached or fallback content.";
          state._alertFallbackShown = true;
        }
      });
  },
});

export const { setCurrentPage, clearApiAlert, clearTopStory, setArticleEnrichment } = newsSlice.actions;

export const selectTopStory = (state) => state.news.topStory;
export const selectArticles = (state) => state.news.articles;
export const selectLoading = (state) => state.news.loading;
export const selectError = (state) => state.news.error;
export const selectCurrentPage = (state) => state.news.currentPage;
export const selectTotalArticles = (state) => state.news.totalArticles;

export default newsSlice.reducer;