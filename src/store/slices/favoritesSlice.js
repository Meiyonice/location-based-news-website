import { createSlice } from "@reduxjs/toolkit";

const INITIAL_SAVED_LOCATIONS = [
  { name: "Manila", description: "Capital city with active incident monitoring and live updates.", region: "Philippines", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=800&auto=format&fit=crop", mapUrl: "https://maps.google.com" },
  { name: "Quezon City", description: "Monitoring traffic, crime reports, and emergency updates.", region: "Metro Manila", image: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=800&auto=format&fit=crop", mapUrl: "https://maps.google.com" },
  { name: "Tokyo", description: "Live monitoring of public transportation and urban activity.", region: "Japan", image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=800&auto=format&fit=crop", mapUrl: "https://maps.google.com" },
  { name: "Paris", description: "Tourist alerts, public events, and city-wide news updates.", region: "France", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop", mapUrl: "https://maps.google.com" },
  { name: "New York City", description: "Real-time reports on transportation, incidents, and local news.", region: "United States", image: "https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?q=80&w=800&auto=format&fit=crop", mapUrl: "https://maps.google.com" },
  { name: "Seoul", description: "Track urban activity, public events, and transportation updates.", region: "South Korea", image: "https://picsum.photos/800/500?random=12", mapUrl: "https://maps.google.com/?q=Seoul" },
  { name: "London", description: "Coverage of city events, transportation, and public incidents.", region: "United Kingdom", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop", mapUrl: "https://maps.google.com" },
  { name: "Dubai", description: "Luxury city updates, travel advisories, and live happenings.", region: "United Arab Emirates", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop", mapUrl: "https://maps.google.com" },
  { name: "Singapore", description: "Highly connected city with live security and traffic monitoring.", region: "Singapore", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=800&auto=format&fit=crop", mapUrl: "https://maps.google.com" },
  { name: "Sydney", description: "Beach city updates, emergency alerts, and public activity tracking.", region: "Australia", image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=800&auto=format&fit=crop", mapUrl: "https://maps.google.com" },
  { name: "Rome", description: "Historic tourist destination with live travel and event coverage.", region: "Italy", image: "https://images.unsplash.com/photo-1525874684015-58379d421a52?q=80&w=800&auto=format&fit=crop", mapUrl: "https://maps.google.com" },
];

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: { items: [], savedLocations: INITIAL_SAVED_LOCATIONS, favoriteLocations: [] },
  reducers: {
    addFavorite(state, action) {
      const exists = state.items.some((fav) => fav.title === action.payload.title);
      if (!exists) state.items.push(action.payload);
    },
    removeFavorite(state, action) {
      const url = action.payload;
      state.items = state.items.filter((item) => item.url !== url);
    },
    addFavoriteLocation(state, action) {
      const name = action.payload;
      const exists = state.favoriteLocations.some((loc) => loc === name);
      if (!exists) state.favoriteLocations.push(name);
    },
    removeFavoriteLocation(state, action) {
      state.favoriteLocations = state.favoriteLocations.filter((loc) => loc !== action.payload);
    },
    removeSavedLocation(state, action) {
      state.savedLocations = state.savedLocations.filter(
        (loc) => loc.name !== action.payload,
      );
    },
  },
});

export const { addFavorite, removeFavorite, addFavoriteLocation, removeFavoriteLocation, removeSavedLocation } = favoritesSlice.actions;
export default favoritesSlice.reducer;
