import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeFavoriteLocation, removeSavedLocation } from "../../store/slices/favoritesSlice";
import { setLocation } from "../../store/slices/appSlice";
import { setCurrentPage } from "../../store/slices/newsSlice";
import { FaMapMarkerAlt, FaHome, FaTrash } from "react-icons/fa";

function SavedLocationsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const savedLocations = useSelector((state) => state.favorites.savedLocations);
  const favoriteLocations = useSelector((state) => state.favorites.favoriteLocations);

  const goToLocation = (name) => {
    dispatch(setLocation(name));
    dispatch(setCurrentPage(1));
    navigate("/");
  };

  return (
    <section className="saved-page">
      <div className="saved-header">
        <div>
          <span className="saved-badge">SAVED PLACES</span>
          <h1>Saved Locations</h1>
          <p>Quickly access your bookmarked places and monitored areas.</p>
        </div>
        <div className="saved-header-icon">
          <FaMapMarkerAlt />
        </div>
      </div>

      {favoriteLocations.length > 0 && (
        <>
          <h2 className="section-title">Your Favorited Locations</h2>
          <div className="saved-grid">
            {favoriteLocations.map((name) => (
              <div className="saved-card" key={name}>
                <div className="saved-image">
                  <img
                    src={`https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&h=400&fit=crop&text=${name}`}
                    alt={name}
                    onError={(e) => { e.currentTarget.src = "https://placehold.co/600x400?text=" + encodeURIComponent(name); }}
                  />
                  <span className="saved-tag">FAVORITE</span>
                </div>
                <div className="saved-content">
                  <h3>{name}</h3>
                  <div className="saved-footer">
                    <div className="saved-actions">
                      <button className="saved-open" onClick={() => goToLocation(name)} aria-label="View news for this location">
                        <FaHome /> View News
                      </button>
                      <button className="saved-remove" onClick={() => dispatch(removeFavoriteLocation(name))} aria-label="Remove from saved locations">
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <h2 className="section-title">Pre-saved Locations</h2>
      {savedLocations.length === 0 ? (
        <div className="saved-empty">
          <FaMapMarkerAlt />
          <h2>No saved locations yet</h2>
          <p>Save locations to monitor incidents and news updates.</p>
        </div>
      ) : (
        <div className="saved-grid">
          {savedLocations.map((location, index) => (
            <div className="saved-card" key={index}>
              <div className="saved-image">
                <img loading="lazy" src={location.image || "https://placehold.co/600x400"} alt={location.name} />
                <span className="saved-tag">LOCATION</span>
              </div>
              <div className="saved-content">
                <h3>{location.name}</h3>
                <p>{location.description}</p>
                <div className="saved-footer">
                  <span>{location.region}</span>
                  <div className="saved-actions">
                    <button className="saved-open" onClick={() => goToLocation(location.name)} aria-label="View news for this location">
                      <FaHome /> View News
                    </button>
                    <button className="saved-remove" onClick={() => dispatch(removeSavedLocation(location.name))} aria-label="Remove saved location">
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default SavedLocationsPage;
