import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchWeather as fetchWeatherApi } from "../../services/weatherApi";

export const fetchWeatherForLocation = createAsyncThunk(
  "weather/fetchForLocation",
  async ({ lat, lon }) => {
    const data = await fetchWeatherApi(lat, lon);
    return data;
  },
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: { data: null, loading: false },
  reducers: {
    setWeather(state, action) {
      state.data = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherForLocation.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWeatherForLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchWeatherForLocation.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { setWeather } = weatherSlice.actions;
export default weatherSlice.reducer;
