import { getDisplayCategory } from "../../utils/categoryFilter";

function HeroSection({ heroNews, badge }) {
  return (
    <div
      className="hero-card"
      onClick={() => heroNews?.link && window.open(heroNews.link, "_blank")}
      style={{
        cursor: "pointer",
        backgroundImage: `url(${
          heroNews?.image || "https://placehold.co/1200x600?text=No+Image"
        })`,
      }}
    >
      <div className="overlay">
        <span className="badge">{badge || "RECENT"}</span>

        <h1>{heroNews?.title || "No headline available"}</h1>

        <p>
          {heroNews?.source_name || heroNews?.source || heroNews?.source_country || "Unknown Source"}
          {" | "}
          {getDisplayCategory(heroNews)}
        </p>
      </div>
    </div>
  );
}

export default HeroSection;