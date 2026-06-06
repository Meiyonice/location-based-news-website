import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../../store/slices/favoritesSlice";
import { MapContainer, TileLayer, CircleMarker, Popup, useMapEvents } from "react-leaflet";
import { FaMapMarkerAlt, FaCheckCircle, FaExclamationTriangle, FaSpinner, FaBookmark } from "react-icons/fa";
import { reverseGeocode } from "../../services/reverseGeoApi";
import { fetchNews } from "../../services/newsApi";
import { matchesCategory } from "../../utils/categoryFilter";
import { createLocationFromNominatim } from "../../utils/location";
import Pagination from "../home/Pagination";

const getDistance = (pointA, pointB) => {
  const latDiff = pointA[0] - pointB[0];
  const lngDiff = pointA[1] - pointB[1];
  return latDiff * latDiff + lngDiff * lngDiff;
};

const getSeedOffset = (seed, index, axis) => {
  const hash = `${seed || "news"}-${index}-${axis}`
    .split("")
    .reduce((total, character) => total + character.charCodeAt(0), 0);
  const value = Math.sin(hash) * 10000;
  const fraction = value - Math.floor(value);
  return (fraction - 0.5) * 0.06;
};

function HeatmapClickHandler({ onMapClick }) {
  useMapEvents({ click(event) { onMapClick([event.latlng.lat, event.latlng.lng]); } });
  return null;
}

function getRisk(item) {
  if (!item || typeof item !== "object") return { level: "Low", color: "#22c55e", type: "Report" };
  const text = [item.title, item.description, item.summary].filter(Boolean).join(" ").toLowerCase();
  if (matchesCategory(item, "Crime")) return { level: "Critical", color: "#ef4444", type: "Crime" };
  const high = ["fire", "flood", "earthquake", "typhoon", "storm", "accident", "crash", "explosion", "shooting", "attack", "hostage", "kidnap"];
  if (high.some((kw) => text.includes(kw))) return { level: "High", color: "#f97316", type: "Disaster" };
  const medium = ["traffic", "health", "hospital", "disease", "outbreak", "protest", "strike", "hazard", "warn"];
  if (medium.some((kw) => text.includes(kw))) return { level: "Medium", color: "#f59e0b", type: "Alert" };
  return { level: "Low", color: "#22c55e", type: "Report" };
}

const buildIncidents = (news = [], centerLat, centerLon) => {
  const incidents = news
    .filter((item) => getRisk(item).level !== "Low")
    .slice(0, 18)
    .map((item, index) => {
      const risk = getRisk(item);
      return {
        id: index, ...risk,
        title: item.title,
        date: item.publish_date || item.pubDate || null,
        image: item.image_url || item.image || item.urlToImage || "https://images.unsplash.com/photo-1504711434969-e33886168f5c",
        url: item.link || item.url || null,
        source: item.source_name || item.source || "News Source",
        position: [centerLat + getSeedOffset(item.title, index, "lat"), centerLon + getSeedOffset(item.title, index, "lng")],
      };
    });
  return incidents;
};

const findNearestIncident = (incidents, selectedPoint) => {
  if (!incidents.length || !selectedPoint) return null;
  return incidents.reduce((nearest, current) => {
    return getDistance(selectedPoint, current.position) < getDistance(selectedPoint, nearest.position) ? current : nearest;
  }, incidents[0]);
};

const normalizeNewsPayload = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.news)) return payload.news;
  if (Array.isArray(payload?.articles)) return payload.articles;
  if (Array.isArray(payload?.results)) return payload.results;
  return [];
};

function IncidentHeatmap({ news, location, lat, lon, search }) {
  const dispatch = useDispatch();
  const favoriteItems = useSelector((state) => state.favorites.items);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [heatmapNews, setHeatmapNews] = useState(Array.isArray(news) ? news : []);
  const [activeLocation, setActiveLocation] = useState(location);
  const [isFetchingNews, setIsFetchingNews] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [incidentPage, setIncidentPage] = useState(1);
  const incidentPageSize = 6;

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

  useEffect(() => {
    setHeatmapNews(Array.isArray(news) ? news : []);
    setActiveLocation(location);
    setIncidentPage(1);
  }, [news, location]);

  const incidents = useMemo(() => buildIncidents(heatmapNews, lat, lon), [heatmapNews, lat, lon]);

  const paginatedIncidents = useMemo(() => {
    const start = (incidentPage - 1) * incidentPageSize;
    return incidents.slice(start, start + incidentPageSize);
  }, [incidents, incidentPage]);

  const openArticle = (url) => { if (url) window.open(url, "_blank"); };

  const getSelectionState = () => {
    if (isFetchingNews) return { type: "loading", title: `Scanning ${activeLocation}...`, description: "Fetching nearby incident reports and local headlines.", icon: <FaSpinner className="status-icon-spin" /> };
    if (fetchError) return { type: "error", title: "No Nearby Reports Found", description: fetchError, icon: <FaExclamationTriangle /> };
    if (selectedIncident) return { type: "success", title: `${selectedIncident.level} — ${selectedIncident.title}`, description: `Closest report to your selected map point.`, icon: <FaCheckCircle style={{ color: selectedIncident.color }} /> };
    return { type: "idle", title: "Area Selected", description: "No nearby report found for this area yet.", icon: <FaMapMarkerAlt /> };
  };

  const selectionState = getSelectionState();

  const stats = useMemo(() => {
    const articles = Array.isArray(heatmapNews) ? heatmapNews : [];
    const counts = { Critical: 0, High: 0, Medium: 0, Low: 0 };
    articles.forEach((item) => {
      const risk = getRisk(item);
      if (risk.level !== "Low") counts[risk.level]++;
    });
    return counts;
  }, [heatmapNews]);

  const handleMapClick = async (clickedPoint) => {
    setSelectedPoint(clickedPoint);
    setFetchError("");
    const currentNearest = findNearestIncident(incidents, clickedPoint);
    setSelectedIncident(currentNearest);
    setIsFetchingNews(true);
    try {
      const geoData = await reverseGeocode(clickedPoint[0], clickedPoint[1]);
      const loc = createLocationFromNominatim(geoData);
      const clickedLocation = loc ? loc.name : null;
      const countryCode = loc ? loc.countryCode : (geoData?.address?.country_code || "");
      setActiveLocation(clickedLocation || location);
      const query = clickedLocation || location || search;
      const response = await fetchNews(query, 1, countryCode);
      const nextNews = normalizeNewsPayload(response);
      const nextIncidents = buildIncidents(nextNews, lat, lon);
      if (!nextNews.length) setFetchError("No nearby news found for this area.");
      setHeatmapNews(nextNews);
      setSelectedIncident(findNearestIncident(nextIncidents, clickedPoint));
    } catch (error) {
      console.error("Heatmap click fetch failed:", error);
      setFetchError("Unable to load nearby news right now.");
    } finally {
      setIsFetchingNews(false);
    }
  };

  return (
    <section className="heatmap-section">
      <div className="heatmap-header">
        <h2>Incident Heatmap</h2>
        <p>View incident density in different areas.</p>
      </div>

      <div className="map-wrapper">
        <div className="heatmap-status">
          <span className="heatmap-dot"></span>
          <div>
            <h4>Heat Activity</h4>
            <p>{isFetchingNews ? "Loading..." : `${incidents.length} active reports detected`}</p>
          </div>
        </div>

        <div className="heatmap-legend">
          <span>Low</span>
          <div className="legend-bar"></div>
          <span>High</span>
        </div>

        <MapContainer center={[lat, lon]} zoom={13} scrollWheelZoom={true} style={{ height: "500px", width: "100%" }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {incidents.map((incident) => (
            <CircleMarker
              key={incident.id}
              center={incident.position}
              radius={35}
              pathOptions={{ fillColor: incident.color, color: incident.color, fillOpacity: 0.35, weight: 0 }}
            >
              <Popup>
                <div className="heatmap-popup">
                  <span className="risk-badge" style={{ background: incident.color }}>{incident.level}</span>
                  <p>{incident.title}</p>
                  {incident.url && <button onClick={() => openArticle(incident.url)} aria-label="Read article">Read Article</button>}
                </div>
              </Popup>
            </CircleMarker>
          ))}

          <HeatmapClickHandler onMapClick={handleMapClick} />

          {selectedPoint && (
            <CircleMarker
              center={selectedPoint}
              radius={8}
              pathOptions={{ fillColor: "#ffffff", color: "#0f172a", fillOpacity: 1, weight: 2 }}
            >
              <Popup>
                <div className="heatmap-popup">
                  {selectedIncident && <span className="risk-badge" style={{ background: selectedIncident.color }}>{selectedIncident.level}</span>}
                  <h4>{selectedIncident?.title || "No nearby report found for this area yet."}</h4>
                  {selectedIncident?.url && <button onClick={() => openArticle(selectedIncident.url)} aria-label="Read nearest article">Read Nearest Article</button>}
                </div>
              </Popup>
            </CircleMarker>
          )}
        </MapContainer>
      </div>

      {selectedPoint && (
        <div className={`heatmap-selection-card heatmap-selection-${selectionState.type}`}>
          <div className="heatmap-selection-icon">{selectionState.icon}</div>
          <div className="heatmap-selection-content">
            <div className="heatmap-selection-meta">
              <span>Selected Area</span>
              <span>{selectedPoint[0].toFixed(4)}, {selectedPoint[1].toFixed(4)}</span>
            </div>
            <h4>{selectionState.title}</h4>
            <p>{selectionState.description}</p>
          </div>
        </div>
      )}

      {heatmapNews.length > 0 && (
        <div className="stats-grid">
          <div className="stat-card stat-rc-low">
            <h3>{stats.Low}</h3>
            <p>Low</p>
          </div>
          <div className="stat-card stat-rc-medium">
            <h3>{stats.Medium}</h3>
            <p>Medium</p>
          </div>
          <div className="stat-card stat-rc-high">
            <h3>{stats.High}</h3>
            <p>High</p>
          </div>
          <div className="stat-card stat-rc-critical">
            <h3>{stats.Critical}</h3>
            <p>Critical</p>
          </div>
        </div>
      )}

      <div className="incident-panel">
        <div className="incident-header">
          <h2>Recent Incidents in {activeLocation}</h2>
          <p>Latest reported news and public activity nearby.</p>
        </div>

        <div className="incident-grid">
          {incidents.length === 0 && !isFetchingNews && (
            <p className="no-incidents">No incidents found for this area.</p>
          )}
          {paginatedIncidents.map((incident) => (
            <div className="incident-card" key={incident.id} onClick={() => openArticle(incident.url)}>
              <div className="incident-image">
                <img
                  src={incident.image}
                  alt={incident.title}
                  onError={(event) => { event.currentTarget.src = "https://images.unsplash.com/photo-1504711434969-e33886168f5c"; }}
                />
                <span className="incident-tag" style={{ background: incident.color }}>{incident.level}</span>
              </div>
              <div className="incident-content">
                <h3>{incident.title}</h3>
                <div className="news-footer">
                  <div className="news-footer-left">
                    <span className="news-source">{incident.source}</span>
                    <span className="news-date">
                      {incident.date ? new Date(incident.date).toLocaleDateString() : "Latest News"}
                    </span>
                  </div>
                  <button
                    className={`news-bookmark-btn ${favoriteItems.some((fav) => fav.title === incident.title) ? "saved" : ""}`}
                    onClick={(e) => toggleFavorite(incident, e)}
                    aria-label={favoriteItems.some((fav) => fav.title === incident.title) ? "Remove bookmark" : "Bookmark incident"}
                  >
                    <FaBookmark className={`news-bookmark ${favoriteItems.some((fav) => fav.title === incident.title) ? "saved" : ""}`} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Pagination currentPage={incidentPage} setCurrentPage={setIncidentPage} totalArticles={incidents.length} pageSize={incidentPageSize} />
      </div>
    </section>
  );
}

export default IncidentHeatmap;
