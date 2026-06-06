import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  setSearchInput, setLocation, setLocationData, toggleDarkMode,
  selectLocation, selectSearchInput, selectDarkMode,
} from "../../store/slices/appSlice";
import { setCurrentPage } from "../../store/slices/newsSlice";
import { addFavoriteLocation, removeFavoriteLocation } from "../../store/slices/favoritesSlice";
import profilePic from "../../assets/profile.png";
import { FaSun, FaMoon, FaSearch, FaBookmark, FaRegBookmark, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { titleCase } from "../../utils/format";
import { fetchSuggestions, geocodeQuery, getQueryKey } from "../../utils/location";

const RECENT_KEY = "newshub_recent_locations";
const MAX_RECENT = 8;

function getRecentLocations() {
  try {
    const raw = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
    return raw.map((item) => {
      if (typeof item === "string") {
        const parts = item.split(", ");
        return { name: parts[0], country: parts.slice(1).join(", "), displayName: item };
      }
      return item;
    });
  } catch {
    return [];
  }
}

function saveRecentLocation(loc) {
  const obj = typeof loc === "object" && loc !== null
    ? { name: loc.name, admin1: loc.admin1 || "", country: loc.country || "", displayName: loc.displayName || loc.name }
    : { name: loc, displayName: loc };
  const recent = getRecentLocations().filter((r) => getQueryKey(r.name) !== getQueryKey(obj.name));
  recent.unshift(obj);
  if (recent.length > MAX_RECENT) recent.length = MAX_RECENT;
  localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
}

function Topbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchInput = useSelector(selectSearchInput);
  const location = useSelector(selectLocation);
  const darkMode = useSelector(selectDarkMode);
  const favoriteLocations = useSelector((state) => state.favorites.favoriteLocations);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const mouseNearTop = useRef(false);
  const isLocationSaved = favoriteLocations.includes(location);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const debounceRef = useRef(null);

  const fetchSuggestionData = useCallback(async (query) => {
    if (!query.trim()) { setSuggestions([]); return; }
    const results = await fetchSuggestions(query, 6);
    setSuggestions(results);
  }, []);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    dispatch(setSearchInput(val));
    clearTimeout(debounceRef.current);
    if (val.trim()) {
      debounceRef.current = setTimeout(() => fetchSuggestionData(val), 250);
    } else {
      setSuggestions(getRecentLocations().slice(0, 5));
    }
    setShowSuggestions(true);
  };

  const selectLocation_ = (loc) => {
    if (typeof loc === "object" && loc !== null) {
      dispatch(setLocationData(loc));
      dispatch(setSearchInput(loc.displayName || loc.name));
      saveRecentLocation(loc);
    } else {
      dispatch(setLocation(loc));
      dispatch(setSearchInput(loc));
      saveRecentLocation(loc);
    }
    dispatch(setCurrentPage(1));
    setShowSuggestions(false);
    navigate("/");
  };

  const handleSearchKeyDown = async (e) => {
    if (e.key === "Enter") {
      if (!searchInput.trim()) return;
      const geo = await geocodeQuery(searchInput.trim());
      if (geo) {
        selectLocation_(geo);
      } else {
        selectLocation_(searchInput.trim());
      }
    }
    if (e.key === "Escape") setShowSuggestions(false);
  };

  const handleFocus = () => {
    if (!searchInput.trim()) {
      setSuggestions(getRecentLocations().slice(0, 5));
    }
    setShowSuggestions(true);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowSuggestions(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.__programmaticScroll) return;
      const currentY = window.scrollY;
      if (currentY > 120 && currentY > lastScrollY.current) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };
    const handleMouseMove = (e) => {
      mouseNearTop.current = e.clientY < 70;
      if (mouseNearTop.current) {
        setHidden(false);
      } else if (window.scrollY > 120) {
        setHidden(true);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <header className={`topbar${hidden ? " topbar-hidden" : ""}`}>
      <div className="search-box" ref={searchRef}>
        <FaSearch />
        <input
          type="text"
          placeholder="Search location..."
          value={searchInput}
          onChange={handleSearchChange}
          onKeyDown={handleSearchKeyDown}
          onFocus={handleFocus}
        />
        {showSuggestions && suggestions.length > 0 && (
          <div className="search-suggestions">
            {suggestions.map((loc, i) => {
              const isRecent = getRecentLocations().some(
                (r) => getQueryKey(r.name) === getQueryKey(loc.name)
              );
              return (
                <div key={i} className="search-suggestion-item" onMouseDown={() => selectLocation_(loc)}>
                  {isRecent ? <FaClock className="suggestion-icon" /> : <FaMapMarkerAlt className="suggestion-icon" />}
                  <span>{loc.displayName}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="topbar-right">
        <button
          className="location-btn"
          onClick={() =>
            dispatch(isLocationSaved ? removeFavoriteLocation(location) : addFavoriteLocation(location))
          }
          title={isLocationSaved ? "Remove from saved" : "Save this location"}
        >
          <span className="location-text">{titleCase(location)}</span>
          {isLocationSaved ? (
            <FaBookmark style={{ color: "#2563eb", fontSize: 14 }} />
          ) : (
            <FaRegBookmark style={{ fontSize: 14 }} />
          )}
        </button>

        <button className="theme-btn" onClick={() => dispatch(toggleDarkMode())} aria-label="Toggle dark mode">
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <div className="profile">
          <img src={profilePic} alt="profile" className="profile-image" />
          <span>Mono</span>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
