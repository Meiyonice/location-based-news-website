import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { FaExternalLinkAlt, FaImage, FaPlay, FaYoutube, FaPhotoVideo, FaMicrophone, FaHeadphones } from "react-icons/fa";
import { FaArrowUpWideShort, FaArrowDownWideShort } from "react-icons/fa6";
import { selectLocation } from "../../store/slices/appSlice";
import { useArticleReader } from "../../hooks/useArticleReader";
import Pagination from "../home/Pagination";

const VIDEO_PATTERNS = [
  "youtube", "youtu.be", "vimeo", "dailymotion", "twitch", "tiktok",
  ".mp4", ".webm", "/video/", "/watch/", "streamable", "facebook.com/watch",
];
const AUDIO_PATTERNS = [
  "spotify", "soundcloud", "podcast", ".mp3", ".wav", ".ogg", "applepodcast",
  "googlepodcast", "stitcher", "iheart", "tunein", "audioboom", "spreaker",
];

function getMediaType(item) {
  const urls = [item.url, item.link, item.source_url, item.video_url, item.audio_url].filter(Boolean);
  const text = [item.title, item.description, item.summary, item._enrichedText, item.content, item.text]
    .filter(Boolean).join(" ").toLowerCase();

  const hasVideoUrl = urls.some((u) => VIDEO_PATTERNS.some((p) => u.includes(p)));
  const hasAudioUrl = urls.some((u) => AUDIO_PATTERNS.some((p) => u.includes(p)));

  if (hasVideoUrl) return "Video";
  if (hasAudioUrl) return "Audio";
  if (text.includes("watch video") || text.includes("watch now") || /\bvideo\b/.test(text)) return "Video";
  if (text.includes("listen") || text.includes("podcast") || text.includes("audio")) return "Audio";
  if (/\byoutube\b|\bvimeo\b/.test(text) && (text.includes("embed") || text.includes("watch") || text.includes("player"))) return "Video";
  if (item.video_url) return "Video";
  if (item.image || item.image_url) return "Image";
  return "Article";
}

const mediaRank = { Video: 0, Audio: 1, Image: 2, Article: 3 };

function MultimediaPage() {
  const news = useSelector((state) => state.news.articles);
  const location = useSelector(selectLocation);
  const [sortOrder, setSortOrder] = useState("newest");
  const [page, setPage] = useState(1);
  const [mediaFilter, setMediaFilter] = useState("all");
  const pageSize = 9;

  useArticleReader(Array.isArray(news) ? news : []);

  const handleSort = () => {
    setSortOrder(sortOrder === "newest" ? "oldest" : "newest");
    setPage(1);
  };

  const allMultimedia = useMemo(() => {
    if (!Array.isArray(news)) return [];
    let filtered = news.filter((item) => item.title);
    if (mediaFilter === "video") filtered = filtered.filter((item) => getMediaType(item) === "Video");
    else if (mediaFilter === "audio") filtered = filtered.filter((item) => getMediaType(item) === "Audio");
    else if (mediaFilter === "image") filtered = filtered.filter((item) => getMediaType(item) === "Image");
    else filtered = filtered.filter((item) => getMediaType(item) !== "Article");

    filtered = [...filtered].sort((a, b) => {
      const rankDiff = mediaRank[getMediaType(a)] - mediaRank[getMediaType(b)];
      if (rankDiff !== 0) return rankDiff;
      if (sortOrder === "oldest") {
        const dateA = a.pubDate || a.publish_date || "";
        const dateB = b.pubDate || b.publish_date || "";
        return String(dateA).localeCompare(String(dateB));
      }
      const dateA = a.pubDate || a.publish_date || "";
      const dateB = b.pubDate || b.publish_date || "";
      return String(dateB).localeCompare(String(dateA));
    });
    return filtered;
  }, [news, sortOrder, mediaFilter]);

  const multimediaNews = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allMultimedia.slice(start, start + pageSize);
  }, [allMultimedia, page]);

  const videoUrl = useMemo(() => {
    if (!location) return null;
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(location + " news")}`;
  }, [location]);

  const counts = useMemo(() => {
    if (!Array.isArray(news)) return { Video: 0, Audio: 0, Image: 0, Article: 0 };
    const c = { Video: 0, Audio: 0, Image: 0, Article: 0 };
    news.forEach((item) => { if (item.title) c[getMediaType(item)]++; });
    return c;
  }, [news]);

  const filters = [
    { key: "all", label: `All Media (${counts.Video + counts.Audio + counts.Image})` },
    { key: "video", label: `Videos (${counts.Video})` },
    { key: "audio", label: `Audio (${counts.Audio})` },
    { key: "image", label: `Images (${counts.Image})` },
  ];

  const mediaIcon = (type) => {
    switch (type) {
      case "Video": return <FaPlay />;
      case "Audio": return <FaHeadphones />;
      case "Image": return <FaPhotoVideo />;
      default: return <FaImage />;
    }
  };

  const overlayIcon = (type) => {
    switch (type) {
      case "Video": return <FaPlay />;
      case "Audio": return <FaMicrophone />;
      default: return <FaPhotoVideo />;
    }
  };

  return (
    <div className="multimedia-page">
      <div className="multimedia-header">
        <div>
          <span className="multimedia-badge">MEDIA GALLERY</span>
          <h1>Multimedia</h1>
          <p>Video, audio, and image-rich stories from {location || "your area"}.</p>
        </div>
        <div className="multimedia-icon">
          <FaImage />
        </div>
      </div>

      <div className="multimedia-filters">
        {filters.map((f) => (
          <button
            key={f.key}
            className={`multimedia-filter-btn ${mediaFilter === f.key ? "active" : ""}`}
            onClick={() => { setMediaFilter(f.key); setPage(1); }}
          >
            {mediaIcon(f.key === "all" ? "Image" : f.key === "video" ? "Video" : f.key === "audio" ? "Audio" : "Image")}
            {f.label}
          </button>
        ))}
      </div>

      <div className="section-header-row">
        <div></div>
        <button
          className="sort-toggle"
          onClick={handleSort}
          title={`Sort by ${sortOrder === "newest" ? "oldest" : "newest"} first`}
        >
          {sortOrder === "newest" ? <FaArrowDownWideShort /> : <FaArrowUpWideShort />}
          <span>{sortOrder === "newest" ? "Newest" : "Oldest"}</span>
        </button>
      </div>

      {multimediaNews.length === 0 ? (
        <p className="empty-state">
          {mediaFilter === "all"
            ? "No multimedia stories available for this location."
            : `No ${mediaFilter} content found for this location.`}
        </p>
      ) : (
        <div className="multimedia-grid">
          {multimediaNews.map((item, index) => {
            const type = getMediaType(item);
            return (
              <div
                key={index}
                className={`multimedia-card${type === "Video" ? " has-video" : ""}${type === "Audio" ? " has-audio" : ""}`}
                onClick={() => window.open(item.url, "_blank")}
              >
                <div className="multimedia-image">
                  <img
                    src={item.image || "https://placehold.co/400x300?text=No+Image"}
                    alt={item.title}
                    onError={(event) => {
                      event.currentTarget.src = "https://placehold.co/400x300?text=No+Image";
                    }}
                  />
                  <div className="multimedia-overlay-icon">
                    {overlayIcon(type)}
                  </div>
                  <span className="multimedia-tag">{type}</span>
                </div>

                <div className="multimedia-content">
                  <h3>{item.title}</h3>

                  <div className="multimedia-footer">
                    <div className="multimedia-footer-left">
                      <span className="news-source">{item.source_name || item.source || "Unknown"}</span>
                      <span className="news-date">
                        {item.publish_date
                          ? new Date(item.publish_date).toLocaleDateString()
                          : "Latest"}
                      </span>
                    </div>
                    <button>
                      <FaExternalLinkAlt />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Pagination currentPage={page} setCurrentPage={setPage} totalArticles={allMultimedia.length} pageSize={pageSize} />

      {videoUrl && (
        <div className="multimedia-video-section">
          <div className="multimedia-video-header">
            <FaYoutube style={{ color: "#ff0000", fontSize: 24 }} />
            <h2>Video Coverage</h2>
          </div>
          <p className="multimedia-video-desc">
            Watch news videos about {location} on YouTube.
          </p>
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="multimedia-video-btn"
          >
            <FaPlay /> Watch on YouTube
          </a>
        </div>
      )}
    </div>
  );
}

export default MultimediaPage;
