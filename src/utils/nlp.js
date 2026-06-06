import nlp from "compromise";

const PHILIPPINE_CITIES = new Set([
  "manila", "quezon", "makati", "taguig", "pasig", "mandaluyong", "pasay",
  "cebu", "davao", "zamboanga", "bacolod", "iloilo", "baguio", "angeles",
  "cagayan de oro", "butuan", "general santos", "tacloban", "legazpi",
  "naga", "dagupan", "san fernando", "tarlac", "olongapo", "batangas",
  "lipa", "lucena", "calamba", "biñan", "cabuyao", "muntinlupa",
  "paranaque", "las piñas", "caloocan", "navotas", "malabon", "valenzuela",
  "marikina", "san juan", "pateros",
]);

const ORG_KEYWORDS = {
  crime: ["police", "fb.i", "nbi", "court", "supreme court", "justice", "prosecutor", "judge", "lawyer", "attorney", "fbi", "cia", "ncic", "pnp", "afp", "crime lab", "prison", "jail", "bureau of", "task force", "anti-"],
  education: ["university", "college", "school", "department of education", "deped", "student council", "school board", "academy", "institute of", "university of", "state university", "college of"],
  nation: ["senate", "congress", "government", "house of representatives", "palace", "malacañang", "parliament", "supreme court", "department of", "commission on", "authority of", "national", "republic of", "federal", "ministry of", "office of the", "election commission", "central bank", "treasury", "embassy of", "consulate", "united nations", "nato", "european union", "asean", "world bank", "imf"],
  sports: ["league", "team", "club", "association", "federation", "nba", "pba", "fifa", "nfl", "mlb", "nhl", "uefa", "olympic committee", "sports", "athletic", "gym", "stadium", "arena", "sports complex"],
};

export function extractEntities(text) {
  if (!text) return { places: [], dates: [], organizations: [], people: [] };
  try {
    const doc = nlp(text);
    return {
      places: doc.places().out("array"),
      dates: doc.match("#Date").out("array"),
      organizations: doc.organizations().out("array"),
      people: doc.people().out("array"),
    };
  } catch {
    return { places: [], dates: [], organizations: [], people: [] };
  }
}

export function getNERCategoryBoost(item) {
  const text = [item?.title, item?.description, item?.summary, item?.text, item?.content, item?._enrichedText]
    .filter(Boolean).join(". ");
  if (!text) return null;

  const { organizations } = extractEntities(text);
  const lower = text.toLowerCase();

  const orgNames = organizations.map((o) => o.toLowerCase());

  for (const org of orgNames) {
    const lowered = org;
    for (const [cat, keywords] of Object.entries(ORG_KEYWORDS)) {
      if (keywords.some((kw) => lowered.includes(kw))) return cat;
    }
  }

  for (const [cat, keywords] of Object.entries(ORG_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) return cat;
  }

  return null;
}

export function extractLocationFromText(text) {
  if (!text) return null;
  const { places } = extractEntities(text);
  const lowerPlaces = places.map((p) => p.toLowerCase());
  const found = lowerPlaces.find((p) => PHILIPPINE_CITIES.has(p));
  if (found) return found.charAt(0).toUpperCase() + found.slice(1);
  if (places.length > 0) {
    const p = places[0];
    return p.charAt(0).toUpperCase() + p.slice(1);
  }
  return null;
}

export function hasFutureDates(text) {
  if (!text) return false;
  const { dates } = extractEntities(text);
  return dates.length > 0;
}

export default nlp;
