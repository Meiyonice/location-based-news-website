const CATEGORY_KEYWORDS = {
  Nation: [
    "government", "politics", "political", "president", "presidential",
    "congress", "congressional", "senate", "senator", "election", "vote", "voter",
    "legislation", "legislative", "legislature", "lawmaker", "policy", "reform",
    "administration", "cabinet", "minister", "parliament", "diplomacy", "diplomat",
    "embassy", "ambassador", "treaty", "sanction", "tariff", "federal",
    "constitution", "constitutional", "democracy", "democratic", "republic",
    "governor", "mayor", "veto", "impeachment", "referendum", "caucus",
    "campaign", "ballot", "constituent", "bipartisan", "lobby", "filibuster",
    "subpoena", "hearing", "testimony", "inaugural", "inauguration",
    "sovereign", "executive", "judicial", "ratification", "policymaker",
    "state of the union", "military", "defense", "foreign", "armed forces",
    "navy", "army", "air force", "marines", "national security", "intelligence",
    "white house", "capitol hill", "supreme court", "federal judge",
    "bipartisan", "electoral", "voting rights", "civil rights",
  ],
  Community: [
    "community", "local", "neighborhood", "residents", "barangay", "town",
    "municipal", "municipality", "village", "civic", "grassroots", "outreach",
    "charity", "donation", "donor", "volunteer", "volunteering",
    "cooperative", "parish", "congregation", "worship", "faith",
    "community service", "public works", "infrastructure", "sidewalk",
    "street lighting", "drainage", "flood control", "waste management",
    "garbage collection", "recycling", "clean-up", "cleanup drive",
    "tree planting", "blood donation", "medical mission", "feeding program",
    "livelihood", "homeowners", "neighborhood watch",
    "senior citizen", "pwd", "persons with disability",
    "town hall", "barangay captain", "barangay chairman",
    "sk chairman", "sangguniang kabataan", "youth council",
    "community center", "public service", "city council",
    "fellowship", "religion", "religious", "church", "temple", "mosque",
    "block party", "street fair", "farmer's market", "community garden",
    "after-school", "youth program", "park", "playground",
  ],
  Crime: [
    "crime", "criminal", "police", "arrest", "arrested", "investigation",
    "investigate", "investigator", "court", "shooting", "robbery", "fraud",
    "murder", "homicide", "assault", "theft", "burglary", "violence",
    "violent", "suspect", "defendant", "trial", "verdict", "sentence",
    "sentenced", "prison", "jail", "detention", "corruption", "bribery",
    "embezzlement", "cybercrime", "drug", "trafficking", "kidnapping",
    "kidnap", "hostage", "terrorism", "terrorist", "attack", "abuse",
    "harassment", "discrimination", "lawsuit", "litigation", "attorney",
    "prosecutor", "prosecution", "judge", "jury", "witness", "evidence",
    "forensic", "crime scene", "vandalism", "riot", "looting", "smuggling",
    "money laundering", "extortion", "blackmail", "perjury", "contempt",
    "appeal", "acquittal", "conviction", "indictment", "warrant",
    "surveillance", "manhunt", "fugitive", "gang", "cartel", "mafia",
    "domestic violence", "sexual assault", "rape", "battery",
    "restraining order", "plea deal", "plea bargain", "mistrial",
    "death penalty", "capital punishment", "life sentence", "parole",
    "recidivism", "rehabilitation", "crimin",
  ],
  Education: [
    "education", "educational", "school", "campus", "student", "students",
    "teacher", "teachers", "university", "college", "scholarship",
    "scholar", "academic", "curriculum", "professor", "dean", "faculty",
    "graduate", "graduation", "undergraduate", "degree", "diploma",
    "enrollment", "tuition", "classroom", "lecture", "study", "research",
    "laboratory", "lab", "library", "dormitory", "exam", "examination",
    "test", "grade", "homework", "assignment", "lesson", "training",
    "vocational", "kindergarten", "elementary", "high school", "principal",
    "superintendent", "school board", "accreditation",
    "extracurricular", "tutor", "tutoring", "mentor", "internship",
    "fellowship", "doctorate", "master degree", "bachelor", "alumni",
    "alumnus", "commencement", "semester", "trimester", "quarter",
    "enroll", "register", "admission", "preschool", "nursery",
    "homeschool", "learning", "literacy", "numeracy", "science fair",
    "field trip", "pta", "parent-teacher", "honor roll", "dean list",
    "scholastic", "academic", "class", "classroom", "professor",
    "lecturer", "curriculum", "syllabus", "grade", "exam",
  ],
  Sports: [
    "sports", "sport", "athlete", "athletic", "match", "game", "tournament",
    "league", "football", "basketball", "volleyball", "tennis", "olympic",
    "olympics", "olympian", "soccer", "baseball", "golf", "cricket", "rugby",
    "swimming", "swimmer", "athletics", "championship", "medal", "medalist",
    "gold medal", "silver medal", "bronze medal", "coach", "playoff", "play-off",
    "season", "score", "scored", "victory", "defeat", "stadium", "arena",
    "doping", "world cup", "grand slam", "marathon", "cycling", "boxing",
    "mma", "wrestling", "gymnastics", "skating", "hockey", "badminton",
    "table tennis", "weightlifting", "karate", "judo", "taekwondo", "triathlon",
    "semi-final", "semifinal", "quarterfinal", "qualifier", "standings",
    "recruit", "recruiting", "draft pick", "free agent", "trade deadline",
    "halftime", "overtime", "penalty", "foul", "goal", "touchdown", "home run",
    "pitcher", "quarterback", "striker", "goalkeeper", "golfer", "skier",
    "nba", "nfl", "mlb", "nhl", "fifa", "uefa", "ncaa",
    "espn", "sports illustrated", "athlete", "paralympic",
    "lap", "heat", "final", "pre-season", "premier league",
  ],
  Entertainment: [
    "movie", "film", "cinema", "actor", "actress", "director", "hollywood",
    "music", "musician", "singer", "song", "album", "concert", "tour",
    "celebrity", "star", "tv", "television", "show", "episode", "series",
    "streaming", "netflix", "hulu", "disney", "actor", "actress",
    "award", "awards", "oscar", "grammy", "emmy", "tony",
    "festival", "performance", "theater", "theatre", "broadway",
    "dance", "dancer", "art", "artist", "exhibition", "gallery",
    "culture", "cultural", "entertainment", "entertain",
    "youtube", "tiktok", "influencer", "viral",
    "comedy", "comedian", "stand-up", "circus",
    "opera", "orchestra", "symphony", "ballet",
  ],
  Business: [
    "business", "economy", "economic", "market", "stock", "stock market",
    "finance", "financial", "bank", "banking", "investment", "investor",
    "entrepreneur", "startup", "company", "corporation", "corporate",
    "industry", "industrial", "trade", "commerce", "commercial",
    "revenue", "profit", "earnings", "quarterly", "fiscal",
    "ceo", "executive", "chairman", "board of directors",
    "merger", "acquisition", "ipo", "public offering",
    "shareholder", "dividend", "bond", "commodity", "future",
    "inflation", "deflation", "recession", "gdp", "gross domestic",
    "interest rate", "federal reserve", "central bank", "monetary",
    "tax", "tariff", "duty", "export", "import", "supply chain",
    "manufacturing", "production", "factory", "plant",
    "retail", "wholesale", "franchise", "franchising",
    "real estate", "property", "housing market", "mortgage",
  ],
  Lifestyle: [
    "health", "healthcare", "medical", "hospital", "clinic", "doctor",
    "physician", "surgeon", "nurse", "patient", "medicine", "medication",
    "treatment", "therapy", "therapist", "surgery", "vaccine", "vaccination",
    "disease", "illness", "symptom", "diagnosis", "wellness",
    "nutrition", "diet", "fitness", "exercise", "workout", "yoga",
    "food", "recipe", "cooking", "chef", "restaurant", "cuisine",
    "travel", "tourism", "tourist", "vacation", "holiday", "destination",
    "hotel", "resort", "airline", "flight", "cruise",
    "beauty", "fashion", "style", "makeup", "skincare", "cosmetic",
    "relationship", "marriage", "divorce", "parenting", "family",
    "wellness", "mental health", "meditation", "mindfulness",
    "home", "garden", "decor", "interior", "renovation", "diy",
    "pets", "pet", "dog", "cat", "animal", "veterinary",
    "mental", "cancer", "virus", "epidemic", "pandemic", "obesity",
    "suicide", "addiction", "allergy", "surgery",
  ],
  More: [
    "technology", "tech", "digital", "software", "hardware", "app", "mobile",
    "computer", "computing", "internet", "online", "website", "platform",
    "artificial intelligence", "ai", "machine learning", "deep learning",
    "data", "big data", "database", "cloud", "server", "cybersecurity",
    "hacker", "hacking", "encryption", "programming", "coding",
    "innovation", "invention", "patent", "algorithm",
    "science", "scientific", "scientist", "discovery", "experiment",
    "physics", "chemistry", "biology", "genetics", "dna", "space",
    "nasa", "astronomy", "telescope", "satellite", "rocket",
    "climate", "climate change", "global warming", "environment",
    "environmental", "pollution", "conservation", "biodiversity",
    "renewable", "solar", "wind energy", "fossil fuel", "emission",
    "sustainable", "sustainability", "organic",
    "agriculture", "farming", "farmer", "fishery", "aquaculture",
    "robot", "robotics", "drone", "automation", "self-driving",
    "electric vehicle", "ev", "virtual reality", "vr", "augmented reality", "ar",
    "nft", "metaverse", "quantum",
    "weather", "forecast", "earthquake", "volcano", "tsunami",
    "hurricane", "typhoon", "tornado", "flood", "wildfire",
    "cyber attack", "ransomware", "launch", "spacex",
    "nuclear", "energy", "mining", "infrastructure",
    "battery", "semiconductor", "chip", "5g", "blockchain",
    "podcast", "streaming", "broadband", "electricity",
    "drought", "heatwave", "wildfire", "landslide", "avalanche",
  ],
};

const API_CATEGORY_MAP = {
  politics: "Nation",
  political: "Nation",
  government: "Nation",
  nation: "Nation",
  national: "Nation",
  domestic: "Nation",
  world: "Nation",
  top: "Nation",
  war: "Nation",
  conflict: "Nation",
  military: "Nation",
  defence: "Nation",
  defense: "Nation",
  sports: "Sports",
  sport: "Sports",
  crime: "Crime",
  criminal: "Crime",
  police: "Crime",
  education: "Education",
  educational: "Education",
  entertainment: "Entertainment",
  culture: "Entertainment",
  arts: "Entertainment",
  business: "Business",
  finance: "Business",
  economy: "Business",
  lifestyle: "Lifestyle",
  health: "Lifestyle",
  healthcare: "Lifestyle",
  medical: "Lifestyle",
  food: "Lifestyle",
  travel: "Lifestyle",
  tourism: "Lifestyle",
  fitness: "Lifestyle",
  religion: "Community",
  faith: "Community",
  community: "Community",
  technology: "More",
  tech: "More",
  science: "More",
  environment: "More",
  environmental: "More",
  climate: "More",
  disaster: "More",
  accident: "More",
  weather: "More",
  general: "More",
  other: "More",
  media: "More",
  obituary: "More",
  noticias: "Nation",
  deportes: "Sports",
  entretenimiento: "Entertainment",
  negocios: "Business",
  salud: "Lifestyle",
  ciencia: "More",
  tecnologia: "More",
};

const CATEGORY_ORDER = ["Nation", "Community", "Crime", "Education", "Sports", "Entertainment", "Business", "Lifestyle"];

const normalizeText = (value) => {
  if (typeof value === "string") return value.toLowerCase();
  if (typeof value === "number") return String(value);
  return "";
};

function getItemCategories(item) {
  const raw = item?.category ?? item?.categories ?? item?.topic ?? item?.tags ?? item?.section ?? item?.subject;
  if (Array.isArray(raw)) return raw.map((c) => normalizeText(c));
  if (typeof raw === "string") return raw.split(",").map((c) => normalizeText(c.trim())).filter(Boolean);
  return [];
}

function matchesByApiCategory(item, selectedCategory) {
  const mapped = getItemCategories(item).map((term) => API_CATEGORY_MAP[term]);
  return mapped.includes(selectedCategory);
}

function makePattern(keyword) {
  return new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
}

function getKeywordScore(item, category) {
  const keywords = CATEGORY_KEYWORDS[category];
  if (!keywords) return 0;

  const title = normalizeText(item?.title || "");
  const body = [item?.description, item?.summary, item?.text, item?.content, item?._enrichedText]
    .filter(Boolean).map((f) => normalizeText(f)).join(" ");

  let score = 0;
  for (const keyword of keywords) {
    const re = makePattern(keyword);
    const inTitle = re.test(title);
    const inBody = re.test(body);
    if (inTitle) score += 3;
    if (inBody && !inTitle) score += 1;
  }
  return score;
}

function getBestCategory(item) {
  const apiCat = getApiCategory(item);
  if (apiCat) return apiCat;

  let bestCat = "More";
  let bestScore = 0;

  for (const cat of CATEGORY_ORDER) {
    const score = getKeywordScore(item, cat);
    if (score > bestScore) {
      bestScore = score;
      bestCat = cat;
    }
  }

  if (bestScore >= 3) {
    const secondScore = [...CATEGORY_ORDER]
      .filter((c) => c !== bestCat)
      .reduce((max, c) => Math.max(max, getKeywordScore(item, c)), 0);
    if (bestScore - secondScore >= 2) return bestCat;
  }

  return "More";
}

function getApiCategory(item) {
  for (const term of getItemCategories(item)) {
    const mapped = API_CATEGORY_MAP[term];
    if (mapped && mapped !== "More") return mapped;
  }
  return null;
}

function matchesSpecificCategory(item) {
  for (const cat of CATEGORY_ORDER) {
    if (matchesByApiCategory(item, cat)) return true;
    if (getKeywordScore(item, cat) >= 3) return true;
  }
  return false;
}

export function matchesCategory(item, selectedCategory) {
  if (!item || typeof item !== "object") return false;
  if (selectedCategory === "All") return true;

  if (selectedCategory === "More") {
    if (matchesSpecificCategory(item)) return false;
    if (matchesByApiCategory(item, "More")) return true;
    if (getKeywordScore(item, "More") >= 3) return true;
    return false;
  }

  if (matchesByApiCategory(item, selectedCategory)) return true;
  if (getKeywordScore(item, selectedCategory) >= 3) return true;
  return false;
}

export function getDisplayCategory(item) {
  if (!item || typeof item !== "object") return "More";

  const raw = getItemCategories(item);
  for (const term of raw) {
    const parts = term.split(",").map((p) => p.trim());
    for (const part of parts) {
      if (API_CATEGORY_MAP[part]) return API_CATEGORY_MAP[part];
    }
  }

  return getBestCategory(item);
}

export function getDisplayCategories(item) {
  if (!item || typeof item !== "object") return ["More"];

  const result = new Set();

  const raw = getItemCategories(item);
  for (const term of raw) {
    for (const part of term.split(",").map((p) => p.trim())) {
      const mapped = API_CATEGORY_MAP[part];
      if (mapped) result.add(mapped);
    }
  }

  for (const cat of CATEGORY_ORDER) {
    if (getKeywordScore(item, cat) >= 3) result.add(cat);
  }

  const filtered = Array.from(result).filter((c) => c !== "More");

  if (filtered.length > 0) {
    filtered.sort((a, b) => CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b));
    return filtered;
  }

  return ["More"];
}
