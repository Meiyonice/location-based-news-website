export function createLocationFromGeoResult(geoResult) {
  if (!geoResult) return null;
  const { name, country, country_code, admin1, admin2, latitude, longitude } = geoResult;
  const parts = [name];
  if (admin1 && admin1 !== name) parts.push(admin1);
  if (country) parts.push(country);
  return {
    name: name || "",
    admin1: admin1 || "",
    admin2: admin2 || "",
    country: country || "",
    countryCode: (country_code || "").toLowerCase(),
    lat: latitude,
    lon: longitude,
    displayName: parts.join(", "),
  };
}

export function createLocationFromNominatim(nominatimData) {
  if (!nominatimData) return null;
  const addr = nominatimData.address || {};
  const name = addr.city || addr.town || addr.municipality || addr.village ||
    addr.suburb || addr.county || addr.state || addr.country || "";
  const admin1 = addr.state || "";
  const admin2 = addr.county || (admin1 === addr.county ? "" : "");
  const country = addr.country || "";
  const parts = [name];
  if (admin1 && admin1 !== name) parts.push(admin1);
  if (country) parts.push(country);
  return {
    name,
    admin1,
    admin2,
    country,
    countryCode: (addr.country_code || "").toLowerCase(),
    lat: parseFloat(nominatimData.lat),
    lon: parseFloat(nominatimData.lon),
    displayName: parts.join(", "),
  };
}

export function normalizeQuery(value) {
  return String(value || "").trim().replace(/\s+/g, " ");
}

export function getQueryKey(value) {
  return normalizeQuery(value).toLowerCase();
}

export function locationsMatch(a, b) {
  if (!a || !b) return false;
  const nameA = (typeof a === "string" ? a : a.name || "").toLowerCase().trim();
  const nameB = (typeof b === "string" ? b : b.name || "").toLowerCase().trim();
  const countryA = (a.country || "").toLowerCase().trim();
  const countryB = (b.country || "").toLowerCase().trim();
  return nameA === nameB && (!countryA || !countryB || countryA === countryB);
}

export async function geocodeQuery(query) {
  const q = normalizeQuery(query);
  if (!q) return null;
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&format=json`
    );
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      return createLocationFromGeoResult(data.results[0]);
    }
    return null;
  } catch {
    return null;
  }
}

export async function fetchSuggestions(query, count = 6) {
  const q = normalizeQuery(query);
  if (!q) return [];
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=${count}&format=json`
    );
    const data = await res.json();
    return (data.results || []).map(createLocationFromGeoResult);
  } catch {
    return [];
  }
}
