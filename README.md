# NewsHub: Location-Based News Website

<p align="center">
  A React-powered news dashboard that delivers location-aware articles, interactive maps, weather data, incident heatmaps, trending analysis, bookmarking, and multi-category classification.
</p>

<p align="center">
  v0.1.0 &bull; ⚛️ React 19 &bull; 🗺️ Leaflet &bull; 🌦️ Open-Meteo &bull; 📰 World News API &bull; 🔁 Redux Toolkit &bull; 🧭 React Router 7
</p>

---

## Features

- **Location-based news** — search and browse articles by city or region via the topbar search with autocomplete suggestions
- **Hero headline** — auto-selected top story with category badge
- **Trending analysis** — articles ranked by keyword frequency and content quality
- **Weather widget** — live temperature, humidity, wind, and conditions via Open-Meteo
- **Interactive map** — click any location to fetch local news with reverse geocoding
- **Incident heatmap** — color-coded risk markers (Low / Medium / High / Critical)
- **Category filtering & multi-tag badges** — Nation, Community, Crime, Education, Sports, Entertainment, Business, Lifestyle, More — with keyword-based auto-classification; articles display all matching categories as tags
- **Strict "More" fallback** — the "More" category only appears when an article matches no specific category; never alongside other tags
- **NLP entity extraction** — article enrichment using Compromise (places, people, organizations, dates)
- **Article reader** — fetches full article content via CORS proxies for analysis
- **Sort & pagination** — newest/oldest toggle with 9-article grid pages; page state persists per route in sessionStorage
- **Favorites** — bookmark individual articles with Redux-persisted state
- **Saved locations** — pre-loaded cities + user-favorited locations for quick switching
- **Dark mode** — full theme toggle across all components
- **Responsive** — desktop sidebar layout adapts to tablet and mobile
- **API fallback** — primary World News API with automatic fallback to NewsData.io

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the project root:

```
REACT_APP_NEWS_API_KEY=your_worldnewsapi_key
REACT_APP_FALLBACK_NEWS_KEY=your_newsdataio_key
```

Both keys are required for news data. Register for free at:
- **World News API** — [worldnewsapi.com](https://worldnewsapi.com/)
- **NewsData.io** — [newsdata.io](https://newsdata.io/)

### 3. Start development server

```bash
npm start
```

Opens the app at [http://localhost:3000](http://localhost:3000). Hot-reloads on changes.

---

## Project Structure

```
src/
├── components/
│   ├── home/              NewsGrid, NewsCard, HeroSection, TrendingCard, WeatherCard, Filters, Pagination
│   ├── layout/            Sidebar, Topbar, ApiAlert, SplashScreen
│   ├── map/               InteractiveMap, IncidentHeatmap
│   └── pages/             CategoriesPage, CategoryPage, TrendingPage, FavoritesPage,
│                          SavedLocationsPage, MultimediaPage, MapDashboard
├── services/
│   ├── newsApi.js          Primary + fallback news fetching with pagination cache
│   ├── weatherApi.js       Open-Meteo weather forecast API
│   ├── reverseGeoApi.js    Nominatim reverse geocoding
│   └── articleReader.js    CORS-proxied article content fetcher
├── store/
│   └── slices/
│       ├── newsSlice.js            Articles, loading, pagination, alert state
│       ├── appSlice.js             Location, dark mode, category, sort preferences
│       ├── favoritesSlice.js       Bookmarked articles + saved locations
│       ├── weatherSlice.js         Weather data state
│       └── articleMetadataSlice.js Enriched article content + entities
├── hooks/
│   └── useArticleReader.js         Background article enrichment via Redux thunk
├── utils/
│   ├── categoryFilter.js           Keyword-based + API category matching (740+ keywords across 9 categories)
│   ├── trendingScore.js            Keyword frequency scoring + quality ranking
│   ├── useFilteredNews.js          Search + category filter hook with memoization
│   ├── location.js                 Geocoding, suggestions, query normalization
│   ├── format.js                   titleCase, sortByDate helpers
│   └── nlp.js                      Compromise-based entity extraction (places, dates, orgs, people)
├── styles/
│   ├── base.css                    CSS variables, resets, animations, scrollbar
│   ├── layout.css                  App shell, sidebar, topbar, search suggestions
│   ├── components.css              All page/content component styles
│   ├── dark.css                    Dark mode overrides for every component
│   └── responsive.css              Breakpoints at 1400px–700px
├── assets/
│   ├── logo.png                    App splash/loading logo
│   └── profile.png                 Profile avatar
├── App.jsx                         Root component with routing, geolocation, weather fetch
└── index.js                        Entry point with Redux Provider + BrowserRouter
```

---

## Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Home | Hero section, weather, trending sidebar, news grid with filters |
| `/trending` | Trending | Articles ranked by keyword frequency + content quality score |
| `/map` | Map Dashboard | Interactive map (click for local news) + incident heatmap |
| `/favorites` | Favorites | Bookmarked articles with sort toggle |
| `/saved` | Saved Locations | Pre-saved cities + user-favorited locations |
| `/multimedia` | Multimedia | Video/audio/image-filtered article gallery |
| `/categories` | Categories | Visual category overview with featured highlight card |
| `/categories/:category` | Category Page | Per-category filtered article grid |

---

## API Reference

| API | Endpoint | Purpose |
|-----|----------|---------|
| World News API | `api.worldnewsapi.com/search-news` | Primary news source (requires `X-API-KEY` header) |
| NewsData.io | `newsdata.io/api/1/latest` | Fallback news source (API key in query param) |
| Open-Meteo Geocoding | `geocoding-api.open-meteo.com/v1/search` | Location search + suggestions |
| Open-Meteo Forecast | `api.open-meteo.com/v1/forecast` | Weather data (temperature, humidity, wind, weather code) |
| Nominatim | `nominatim.openstreetmap.org/reverse` | Reverse geocoding for map clicks |

All APIs are client-side calls with no backend proxy. The news service implements a two-tier fallback: primary API first, then NewsData.io on rate-limit or failure.

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React 19 (Create React App 5) |
| State | Redux Toolkit (5 slices) |
| Routing | React Router 7 |
| Maps | Leaflet + React Leaflet 5 |
| Icons | React Icons (Font Awesome, Weather Icons, Heroicons) |
| NLP | Compromise (entity extraction) |
| HTTP | Fetch API (native) + Axios (Nominatim only) |
| Styling | CSS3 with custom properties, 5 stylesheets |

---

## Architecture Notes

- **State flow**: Location change triggers geocoding → updates Redux `app.location` → dispatches `fetchNewsByLocation` thunk → pagination cached per query in `newsApi.js`
- **Article enrichment**: Background hook `useArticleReader` enriches articles with full text + NLP entities via CORS proxies, stored in `articleMetadata` slice
- **Trending**: Computed client-side by extracting title keywords, scoring by frequency + article quality (image, source, description length, recency)
- **Category classification**: Two-pass approach — first checks API-provided categories via a 58-entry mapping table, then falls back to keyword scoring against 740+ categorized terms. Primary category requires score ≥ 3 with a margin of ≥ 2 over the runner-up to reduce false positives. Articles show all matching categories as badges, sorted by category order. "More" is strictly the fallback and never shown alongside other categories.
- **Pagination**: 9 articles per grid page. Page state is saved per route in `sessionStorage` — first visit starts at page 1, returning remembers where you left off.
- **Topbar**: Visible on scroll-up or when the mouse nears the top; hides on scroll-down (but stays open while interacting with the search dropdown).

---

## License

MIT
