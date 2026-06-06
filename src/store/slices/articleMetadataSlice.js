import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchArticleContent } from "../../services/articleReader";
import { extractEntities, extractLocationFromText } from "../../utils/nlp";
import { setArticleEnrichment } from "./newsSlice";

export const enrichArticle = createAsyncThunk(
  "articleMetadata/enrich",
  async (article, { dispatch }) => {
    const url = article?.url || article?.link;
    if (!url) return { url: null, enriched: false };
    const text = article?.text || article?.content || "";
    const fullText = text.length > 200
      ? text
      : await fetchArticleContent(url);
    if (!fullText || fullText.length < 50) {
      return { url, enriched: false };
    }
    const entities = extractEntities(fullText);
    const location = extractLocationFromText(fullText);
    const sliced = fullText.slice(0, 5000);
    dispatch(setArticleEnrichment({
      url,
      enrichedText: sliced,
      enrichedLocation: location,
      enrichedEntities: entities,
    }));
    return {
      url,
      enriched: true,
      fullText: sliced,
      entities,
      location,
    };
  },
);

const articleMetadataSlice = createSlice({
  name: "articleMetadata",
  initialState: {
    metadata: {},
    loading: false,
  },
  reducers: {
    clearMetadata(state) {
      state.metadata = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(enrichArticle.pending, (state) => {
        state.loading = true;
      })
      .addCase(enrichArticle.fulfilled, (state, action) => {
        state.loading = false;
        const { url, ...data } = action.payload;
        if (url) state.metadata[url] = data;
      })
      .addCase(enrichArticle.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { clearMetadata } = articleMetadataSlice.actions;

export const selectEnrichedText = (state, url) => {
  const meta = state.articleMetadata?.metadata?.[url];
  return meta?.enriched ? meta.fullText : null;
};

export default articleMetadataSlice.reducer;
