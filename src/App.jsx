import { useEffect, useMemo, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchNewsByLocation, setCurrentPage, clearApiAlert, selectArticles } from "./store/slices/newsSlice";
import { fetchWeatherForLocation } from "./store/slices/weatherSlice";
import {
  setCoordinates, setCountryCode,
  selectLocation, selectLocationData, selectLocationVersion,
  selectDarkMode, selectCountryCode,
} from "./store/slices/appSlice";
import { useArticleReader } from "./hooks/useArticleReader";

import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import ApiAlert from "./components/layout/ApiAlert";
import SplashScreen from "./components/layout/SplashScreen";
import HomePage from "./components/home/HomePage";
import TrendingPage from "./components/pages/TrendingPage";
import CategoriesPage from "./components/pages/CategoriesPage";
import CategoryPage from "./components/pages/CategoryPage";
import FavoritesPage from "./components/pages/FavoritesPage";
import SavedLocationsPage from "./components/pages/SavedLocationsPage";
import MultimediaPage from "./components/pages/MultimediaPage";
import MapDashboard from "./components/pages/MapDashboard";

const TOPBAR_ROUTES = ["/", "/categories", "/categories/"];

function App() {
  const dispatch = useDispatch();
  const location = useLocation();
  const currentLocation = useSelector(selectLocation);
  const locationData = useSelector(selectLocationData);
  const darkMode = useSelector(selectDarkMode);
  const currentPage = useSelector((state) => state.news.currentPage);
  const apiAlert = useSelector((state) => state.news.apiAlert);
  const loading = useSelector((state) => state.news.loading);
  const articles = useSelector(selectArticles);
  useArticleReader(articles);

  const hasTopbar = useMemo(() => {
    return TOPBAR_ROUTES.some((r) => location.pathname === r || location.pathname.startsWith(r));
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.pathname]);

  const locationVersion = useSelector(selectLocationVersion);

  useEffect(() => {
    async function loadGeoData() {
      let searchText = currentLocation;
      let countryCode = "";

      if (locationData && locationData.lat != null && locationData.lon != null
          && locationData.name === currentLocation) {
        searchText = locationData.name;
        countryCode = locationData.countryCode || "";
        dispatch(setCoordinates({ lat: locationData.lat, lon: locationData.lon }));
        dispatch(fetchWeatherForLocation({ lat: locationData.lat, lon: locationData.lon }));
        dispatch(setCountryCode(countryCode));
      } else {
        try {
          const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(currentLocation)}`
          );
          const geoData = await geoResponse.json();
          if (geoData.results && geoData.results.length > 0) {
            const { latitude: lat, longitude: lon, country_code, name } = geoData.results[0];
            countryCode = (country_code || "").toLowerCase();
            searchText = name || currentLocation;
            dispatch(setCoordinates({ lat, lon }));
            dispatch(fetchWeatherForLocation({ lat, lon }));
            dispatch(setCountryCode(countryCode));
          }
        } catch (error) {
          console.error("Geocoding error:", error);
        }
      }

      try {
        await dispatch(fetchNewsByLocation({ location: searchText, page: 1, country: countryCode })).unwrap();
      } catch (error) {
        console.error("Data loading error:", error);
      }
    }

    loadGeoData();
  }, [locationVersion, dispatch]); // eslint-disable-line react-hooks/exhaustive-deps

  const prevPageRef = useRef(currentPage);
  const prevPathRef = useRef(location.pathname);
  const countryCode = useSelector(selectCountryCode);

  useEffect(() => {
    if (prevPageRef.current === currentPage) return;
    prevPageRef.current = currentPage;
    const searchText = (locationData && locationData.name) ? locationData.name : currentLocation;
    dispatch(fetchNewsByLocation({ location: searchText, page: currentPage, country: countryCode }));
  }, [currentPage, currentLocation, locationData, countryCode, dispatch]);

  useEffect(() => {
    const prevPath = prevPathRef.current;
    const newPath = location.pathname;
    if (prevPath === newPath) return;

    if (prevPath === "/") {
      sessionStorage.setItem("page:/", String(currentPage));
    }

    prevPathRef.current = newPath;

    if (newPath === "/") {
      const saved = parseInt(sessionStorage.getItem("page:/") || "1", 10);
      if (saved !== currentPage) {
        dispatch(setCurrentPage(saved));
      }
    } else if (currentPage !== 1) {
      dispatch(setCurrentPage(1));
    }
  }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <SplashScreen loading={loading} />
      <div className={darkMode ? "app dark" : "app"}>
        <Sidebar />
        <main className={`main-content${hasTopbar ? " topbar-visible" : ""}`}>
          {apiAlert && <ApiAlert message={apiAlert} onDismiss={() => dispatch(clearApiAlert())} />}
          {hasTopbar && <Topbar />}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/trending" element={<TrendingPage />} />
            <Route path="/map" element={<MapDashboard />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/saved" element={<SavedLocationsPage />} />
            <Route path="/multimedia" element={<MultimediaPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/categories/:category" element={<CategoryPage />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
