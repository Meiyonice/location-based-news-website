# NewsHub: Location-Based News Website

<p align="center">
  React News Dashboard with Interactive Maps, Incident Heatmaps, Weather Widgets, Trending News, Category Filtering, and Favorites.
</p>

<p align="center">
  v0.1.0 • ⚛️ React • 🗺️ Leaflet • 🌦️ Open-Meteo • 📰 World News API • 🔁 Redux • 🧭 React Router
</p>

---

## Installation

### 1. Install dependencies

```bash
npm install
```

This installs all required packages: React, Redux Toolkit, React Router, Leaflet, React Leaflet, Compromise (NLP), React Icons, and others.

### 2. Set up environment variables (required)

Create a `.env` file in the project root:

```
REACT_APP_NEWS_API_KEY=your_worldnewsapi_key
REACT_APP_FALLBACK_NEWS_KEY=your_newsdataio_key
```

Both are required for the app to fetch news data. To get API keys:

- **World News API**: Register at [worldnewsapi.com](https://worldnewsapi.com/) (free tier available)
- **NewsData.io**: Register at [newsdata.io](https://newsdata.io/) (fallback source)

## Running the Development Server

```bash
npm start
```

Opens the app at [http://localhost:3000](http://localhost:3000). The page reloads on code changes.

## Project Structure

```
src/
├── components/
│   ├── home/              Main page components (HeroSection, NewsGrid, Filters, TrendingCard, WeatherCard, Pagination)
│   ├── layout/            Layout components (Sidebar, Topbar, ApiAlert, SplashScreen)
│   ├── map/               Map components (InteractiveMap, IncidentHeatmap)
│   └── pages/             Page-level components (CategoriesPage, CategoryPage, FavoritesPage, TrendingPage, etc.)
├── services/              API services (newsApi, geoApi, weatherApi, reverseGeoApi)
├── store/
│   └── slices/            Redux slices (appSlice, newsSlice, favoritesSlice, weatherSlice, articleMetadataSlice)
├── styles/                CSS stylesheets (components.css, layout.css, dark.css, responsive.css)
├── utils/                 Utilities (categoryFilter.js, useFilteredNews.js, nlp.js, format.js, location.js)
├── App.jsx                Root component with routes
├── index.js               Entry point
└── index.css              Global styles
```

## Features

- **Location-based news** — search articles by city or location
- **Hero headline** — top story picker with badge
- **Trending Now** — cached top articles, updated on location change
- **Weather widget** — live temperature and conditions via Open-Meteo
- **Interactive map** — click anywhere to fetch local news + weather
- **Incident heatmap** — color-coded markers by type
- **Category filtering** — Nation, Community, Crime, Education, Sports, Entertainment, Business, Lifestyle, More
- **Sort** — newest/oldest toggle on all news listing pages
- **Pagination** — 9 grid articles per page
- **Search** — filter news by title/description keywords
- **Favorites** — bookmark articles with persistent Redux state
- **Saved locations** — quick switch between pre-saved cities
- **Dark mode** — full theme toggle with persistent preference
- **Responsive** — desktop, tablet, and mobile layouts

## API Reference

| API | Service | Usage |
|-----|---------|-------|
| World News API | Primary news | `worldnewsapi.com/search-news` |
| NewsData.io | Fallback news | `newsdata.io/api/1/latest` |
| Open-Meteo | Weather + geocoding | `open-meteo.com` |
| Nominatim | Reverse geocoding | `nominatim.openstreetmap.org/reverse` |

## Routes

| Path | Page |
|------|------|
| `/` | Home — hero, news grid, filters, pagination |
| `/trending` | Trending — ranked by keyword frequency |
| `/map` | Map Dashboard — interactive map + heatmap |
| `/favorites` | Favorites — bookmarked articles |
| `/saved` | Saved Locations — quick location switcher |
| `/multimedia` | Multimedia — image/video articles |
| `/categories` | Categories — category overview grid |
| `/categories/:category` | Category Page — per-category articles |

## Tech Stack

| Technology | Usage |
|---|---|
| React (Create React App) | Frontend framework |
| Redux Toolkit | State management |
| React Router v6 | Client-side routing |
| React Leaflet / Leaflet | Interactive maps |
| OpenStreetMap (Nominatim) | Reverse geocoding |
| Open-Meteo | Weather data & geocoding |
| World News API | Primary news source |
| NewsData.io | Fallback news source |
| Compromise | NLP entity extraction |
| React Icons | Icon library |
| CSS3 | Styling with CSS variables |
