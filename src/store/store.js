import { configureStore } from "@reduxjs/toolkit";
import newsReducer from "./slices/newsSlice";
import weatherReducer from "./slices/weatherSlice";
import appReducer from "./slices/appSlice";
import favoritesReducer from "./slices/favoritesSlice";
import articleMetadataReducer from "./slices/articleMetadataSlice";

export const store = configureStore({
  reducer: {
    news: newsReducer,
    weather: weatherReducer,
    app: appReducer,
    favorites: favoritesReducer,
    articleMetadata: articleMetadataReducer,
  },
});
