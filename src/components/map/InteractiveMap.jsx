import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../../store/slices/favoritesSlice";
import { fetchNews } from "../../services/newsApi";
import { reverseGeocode } from "../../services/reverseGeoApi";
import { createLocationFromNominatim } from "../../utils/location";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { FaMapMarkerAlt, FaBookmark, FaSpinner } from "react-icons/fa";

function timeAgo(date) {
  const diff = Date.now() - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}hr${hrs > 1 ? "s" : ""} ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
}

const customIcon = L.divIcon({
  className: "custom-map-marker",
  html: `<div class="marker-pin"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

function MapClickHandler({ location, setSelectedPlace, setMapNews, search, setMapLoading }) {
  useMapEvents({
    async click(e) {
      setMapLoading(true);
      const lat = e.latlng.lat;
      const lon = e.latlng.lng;

      const data = await reverseGeocode(lat, lon);
      const loc = createLocationFromNominatim(data);
      const cityName = loc ? loc.name : null;
      const countryCode = loc ? loc.countryCode : (data?.address?.country_code || "");

      setSelectedPlace({
        name: cityName || `${lat.toFixed(4)}, ${lon.toFixed(4)}`,
        lat, lng: lon,
      });

      const query = cityName || location || search;
      const result = await fetchNews(query, 1, countryCode);
      setMapNews(result.articles || []);
      setMapLoading(false);
    },
  });

  return null;
}

function InteractiveMap({ location, lat, lon, selectedPlace, setSelectedPlace, mapNews, setMapNews, search }) {
  const dispatch = useDispatch();
  const favoriteItems = useSelector((state) => state.favorites.items);
  const [mapLoading, setMapLoading] = useState(false);

  const toggleFavorite = (item, e) => {
    e.stopPropagation();
    const itemUrl = item.url || item.link || item.title;
    const isFav = favoriteItems.some((fav) => fav.url === itemUrl || fav.title === item.title);
    if (isFav) {
      dispatch(removeFavorite(itemUrl));
    } else {
      dispatch(addFavorite(item));
    }
  };

  const stats = useMemo(() => {
    const articles = Array.isArray(mapNews) ? mapNews : [];
    const sources = new Set();
    const categories = new Set();
    let lastUpdate = null;
    articles.forEach((item) => {
      if (item.source_name || item.source) sources.add(item.source_name || item.source);
      categories.add(item.category?.[0] || "General");
      const dateStr = item.pubDate || item.publish_date;
      if (dateStr) {
        const d = new Date(dateStr);
        if (!isNaN(d) && (!lastUpdate || d > lastUpdate)) lastUpdate = d;
      }
    });
    return { total: articles.length, sources: sources.size, categories: categories.size, lastUpdate };
  }, [mapNews]);

  return (
    <section className="interactive-map-section">
      <div className="map-header">
        <h2>Interactive News Map</h2>
        <p>Click anywhere on the map to explore local news and incidents.</p>
      </div>

      <div className="map-wrapper">
        <div className="map-live-badge">● EXPLORE</div>
        {mapLoading && (
          <div className="map-loading-overlay">
            <FaSpinner className="status-icon-spin" />
            <span>Loading news...</span>
          </div>
        )}

        <MapContainer
          center={[lat, lon]}
          zoom={12}
          scrollWheelZoom={true}
          wheelPxPerZoomLevel={120}
          style={{ height: "500px", width: "100%" }}
        >
          {selectedPlace && (
            <Marker position={[selectedPlace.lat, selectedPlace.lng]} icon={customIcon}>
              <Popup>
                <div className="map-popup">
                  <h4>{selectedPlace.name}</h4>
                  <p>Latest local news available.</p>
                </div>
              </Popup>
            </Marker>
          )}

          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <MapClickHandler
            location={location}
            setSelectedPlace={setSelectedPlace}
            setMapNews={setMapNews}
            search={search}
            setMapLoading={setMapLoading}
          />
        </MapContainer>

        {selectedPlace && !mapLoading && (
          <div className="map-floating-card">
            <span className="map-location">
              <FaMapMarkerAlt />
              {selectedPlace.name}
            </span>
            <h3>{mapNews[0]?.title || "No news available"}</h3>
            {mapNews[0] && (
              <button onClick={() => window.open(mapNews[0]?.url || mapNews[0]?.link, "_blank")}>
                Read Article
              </button>
            )}
          </div>
        )}
      </div>

      {mapNews.length > 0 && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.total}</h3>
            <p>Articles Found</p>
          </div>
          <div className="stat-card">
            <h3>{stats.sources}</h3>
            <p>News Sources</p>
          </div>
          <div className="stat-card">
            <h3>{stats.categories}</h3>
            <p>Categories</p>
          </div>
          <div className="stat-card">
            <h3>{stats.lastUpdate ? timeAgo(stats.lastUpdate) : "—"}</h3>
            <p>Last Update</p>
          </div>
        </div>
      )}

      {mapNews.length > 0 && (
        <section className="map-news-section">
          <div className="incident-header">
            <h2>News Around {selectedPlace?.name}</h2>
            <p>Latest local reports, incidents, and public activity nearby.</p>
          </div>

          <div className="incident-grid">
            {mapNews.slice(0, 6).map((item, index) => (
              <div
                className="incident-card"
                key={index}
                onClick={() => window.open(item.link || item.url, "_blank")}
              >
                <div className="incident-image">
                  <img
                    src={item.image_url || item.image || item.urlToImage || "https://images.unsplash.com/photo-1504711434969-e33886168f5c"}
                    alt={item.title}
                    onError={(event) => {
                      event.currentTarget.src = "https://images.unsplash.com/photo-1504711434969-e33886168f5c";
                    }}
                  />
                  <span className="incident-tag">Local News</span>
                </div>

                <div className="incident-content">
                  <h3>{item.title}</h3>
                  <div className="news-footer">
                    <div className="news-footer-left">
                      <span className="news-source">{item.source_name || item.source || "Unknown"}</span>
                      <span className="news-date">
                        {item.pubDate || item.publish_date
                          ? new Date(item.pubDate || item.publish_date).toLocaleDateString()
                          : "Latest News"}
                      </span>
                    </div>
                    <button
                      className={`news-bookmark-btn ${favoriteItems.some((fav) => fav.title === item.title) ? "saved" : ""}`}
                      onClick={(e) => toggleFavorite(item, e)}
                      aria-label={favoriteItems.some((fav) => fav.title === item.title) ? "Remove bookmark" : "Bookmark article"}
                    >
                      <FaBookmark className={`news-bookmark ${favoriteItems.some((fav) => fav.title === item.title) ? "saved" : ""}`} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}

export default InteractiveMap;
