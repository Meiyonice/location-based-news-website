import { NavLink } from "react-router-dom";
import { FaHome, FaFire, FaMapMarkerAlt, FaLayerGroup, FaBookmark, FaHeart, FaPlayCircle, FaGlobeAsia, FaFootballBall, FaExclamationTriangle, FaGraduationCap, FaUsers, FaFilm, FaBriefcase, FaEllipsisH } from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">NewsHub</h2>

      <nav>
        <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
          <FaHome />
          <span>Home</span>
        </NavLink>

        <NavLink to="/trending" className={({ isActive }) => isActive ? "active" : ""}>
          <FaFire />
          <span>Trending</span>
        </NavLink>

        <NavLink to="/map" className={({ isActive }) => isActive ? "active" : ""}>
          <FaMapMarkerAlt />
          <span>Map & Incidents</span>
        </NavLink>

        <NavLink to="/categories" end className={({ isActive }) => isActive ? "active" : ""}>
          <FaLayerGroup />
          <span>Categories</span>
        </NavLink>

        <NavLink to="/favorites" className={({ isActive }) => isActive ? "active" : ""}>
          <FaBookmark />
          <span>Favorites</span>
        </NavLink>

        <NavLink to="/saved" className={({ isActive }) => isActive ? "active" : ""}>
          <FaHeart />
          <span>Saved Locations</span>
        </NavLink>

        <NavLink to="/multimedia" className={({ isActive }) => isActive ? "active" : ""}>
          <FaPlayCircle />
          <span>Multimedia</span>
        </NavLink>
      </nav>

      <div className="sidebar-categories">
        <h4>Categories</h4>

        {[
          { name: "Nation", icon: FaGlobeAsia, circle: "nation-circle" },
          { name: "Community", icon: FaUsers, circle: "community-circle" },
          { name: "Crime", icon: FaExclamationTriangle, circle: "crime-circle" },
          { name: "Education", icon: FaGraduationCap, circle: "education-circle" },
          { name: "Sports", icon: FaFootballBall, circle: "sports-circle" },
          { name: "Entertainment", icon: FaFilm, circle: "entertainment-circle" },
          { name: "Business", icon: FaBriefcase, circle: "business-circle" },
          { name: "Lifestyle", icon: FaHeart, circle: "lifestyle-circle" },
          { name: "More", icon: FaEllipsisH, circle: "more-circle" },
        ].map(({ name, icon: Icon, circle }) => (
          <NavLink key={name} to={`/categories/${name}`} className="category-item">
            <div className={`category-circle ${circle}`}>
              <Icon className="category-icon" />
            </div>
            <span>{name}</span>
          </NavLink>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
