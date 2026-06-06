import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
  name: "app",
  initialState: {
    location: "Manila",
    locationData: null,
    locationVersion: 0,
    lat: 14.5995,
    lon: 120.9842,
    searchInput: "",
    countryCode: "",
    darkMode: false,
    category: "All",
    sortOrder: "newest",
  },
  reducers: {
    setLocation(state, action) {
      state.location = action.payload;
      state.locationData = null;
      state.locationVersion += 1;
    },
    setLocationData(state, action) {
      const data = action.payload;
      if (data) {
        state.locationData = data;
        state.location = data.name || data.displayName;
        state.countryCode = data.countryCode || state.countryCode;
        if (data.lat != null) state.lat = data.lat;
        if (data.lon != null) state.lon = data.lon;
        if (data.countryCode) state.countryCode = data.countryCode;
        state.locationVersion += 1;
      } else {
        state.locationData = null;
      }
    },
    setCoordinates(state, action) {
      state.lat = action.payload.lat;
      state.lon = action.payload.lon;
    },
    setSearchInput(state, action) {
      state.searchInput = action.payload;
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
    setDarkMode(state, action) {
      state.darkMode = action.payload;
    },
    setCountryCode(state, action) {
      state.countryCode = action.payload;
    },
    setCategory(state, action) {
      state.category = action.payload;
    },
    toggleSortOrder(state) {
      state.sortOrder = state.sortOrder === "newest" ? "oldest" : "newest";
    },
  },
});

export const {
  setLocation,
  setLocationData,
  setCoordinates,
  setSearchInput,
  toggleDarkMode,
  setDarkMode,
  setCategory,
  toggleSortOrder,
  setCountryCode,
} = appSlice.actions;

export const selectLocation = (state) => state.app.location;
export const selectLocationData = (state) => state.app.locationData;
export const selectLocationVersion = (state) => state.app.locationVersion;
export const selectSearchInput = (state) => state.app.searchInput;
export const selectDarkMode = (state) => state.app.darkMode;
export const selectCategory = (state) => state.app.category;
export const selectCountryCode = (state) => state.app.countryCode;

export default appSlice.reducer;
