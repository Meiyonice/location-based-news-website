import { useState } from "react";
import { useSelector } from "react-redux";
import InteractiveMap from "../map/InteractiveMap";
import IncidentHeatmap from "../map/IncidentHeatmap";

function MapDashboard() {
  const news = useSelector((state) => state.news.articles);
  const { location, lat, lon, searchInput } = useSelector((state) => state.app);

  const [mapView, setMapView] = useState("interactive");
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [mapNews, setMapNews] = useState([]);

  return (
    <section className="map-dashboard">
      <div className="map-topbar">
        <div>
          <h2>News Explorer</h2>
          <p>Browse local news and discover stories from across the map.</p>
        </div>
      </div>

      <div className="map-toggle">
        <button
          className={mapView === "interactive" ? "active-map-btn" : ""}
          onClick={() => setMapView("interactive")}
        >
          Interactive Map
        </button>
        <button
          className={mapView === "heatmap" ? "active-map-btn" : ""}
          onClick={() => setMapView("heatmap")}
        >
          Heatmap
        </button>
      </div>

      {mapView === "interactive" && (
        <InteractiveMap
          location={location}
          lat={lat}
          lon={lon}
          search={searchInput}
          selectedPlace={selectedPlace}
          setSelectedPlace={setSelectedPlace}
          mapNews={mapNews}
          setMapNews={setMapNews}
        />
      )}

      {mapView === "heatmap" && (
        <IncidentHeatmap
          news={news}
          location={location}
          lat={lat}
          lon={lon}
          search={searchInput}
        />
      )}
    </section>
  );
}

export default MapDashboard;
