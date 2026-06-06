const STOP_WORDS = new Set([
  "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for",
  "of", "with", "by", "from", "up", "about", "into", "over", "after",
  "is", "are", "was", "were", "be", "been", "being", "have", "has",
  "had", "do", "does", "did", "will", "would", "could", "should",
  "may", "might", "shall", "can", "need", "this", "that", "these",
  "those", "it", "its", "they", "them", "their", "what", "which",
  "who", "whom", "when", "where", "why", "how", "all", "each",
  "every", "both", "few", "more", "most", "some", "any", "no",
  "not", "only", "own", "same", "so", "than", "too", "very", "just",
  "because", "as", "until", "while", "if", "else", "then", "now",
  "here", "there", "new", "after", "before", "between", "through",
  "during", "since", "yet", "also", "back", "still", "well",
]);

function extractKeywords(title) {
  if (!title) return [];
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter((word) => word.length > 3 && !STOP_WORDS.has(word));
}

export function computeTrendingScores(articles, topN = 10) {
  if (!Array.isArray(articles) || articles.length === 0) return [];

  const seen = new Set();
  const deduped = [];
  for (const item of articles) {
    const key = (item.url || item.link || "").toLowerCase() + "__" + (item.title || "").toLowerCase().slice(0, 80);
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(item);
  }

  const keywordCounts = {};
  const articleKeywords = {};

  deduped.forEach((item, i) => {
    const keywords = extractKeywords(item.title);
    articleKeywords[i] = keywords;
    keywords.forEach((kw) => {
      keywordCounts[kw] = (keywordCounts[kw] || 0) + 1;
    });
  });

  const sortedKeywords = Object.entries(keywordCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word]) => word);

  const scored = deduped.map((item, i) => {
    const kwScore = articleKeywords[i]?.reduce((sum, kw) => {
      const rank = sortedKeywords.indexOf(kw);
      return rank >= 0 ? sum + (10 - rank) : sum;
    }, 0) || 0;

    let quality = 0;
    const img = item.image || item.image_url || "";
    if (img && !img.includes("placehold") && !img.includes("No+Image")) quality += 3;
    if (item.source_name || item.source) quality += 1;
    const desc = item.description || item.summary || "";
    if (desc && desc !== "No description available." && desc.length > 20) quality += 2;
    if (item.title && item.title.length > 30) quality += 1;
    if (item.url || item.link) quality += 1;

    const date = item.publish_date || item.pubDate;
    const recency = date ? 1 : 0;

    const totalScore = kwScore * 2 + quality + recency;
    return { item, score: totalScore, index: i };
  });

  scored.sort((a, b) => b.score - a.score);

  const topScored = scored.slice(0, topN);

  if (topScored.length < deduped.length && topScored.length < topN) {
    const usedIndexes = new Set(topScored.map((t) => t.index));
    const remaining = deduped
      .filter((_, i) => !usedIndexes.has(i))
      .slice(0, topN - topScored.length)
      .map((item) => ({ item, score: 0 }));
    return [...topScored, ...remaining];
  }

  return topScored;
}

export function computeHeadlineScore(item) {
  if (!item) return -1;
  let score = 0;
  const img = item.image || item.image_url || "";
  if (img && !img.includes("placehold") && !img.includes("No+Image")) score += 3;
  if (item.source_name || item.source) score += 1;
  if (item.title) {
    const t = item.title.toLowerCase();
    if (t.includes("breaking")) score += 6;
    if (t.includes("update")) score += 2;
    if (t.includes("urgent")) score += 4;
    if (t.includes("just in")) score += 3;
    if (t.includes("new")) score += 1;
    if (t.includes("latest")) score += 2;
    if (t.includes("developing")) score += 3;
    if (t.includes("confirmed")) score += 2;
    if (t.length > 30) score += 1;
  }
  const desc = item.description || item.summary || "";
  if (desc && desc !== "No description available." && desc.length > 20) score += 2;
  if (item.url || item.link) score += 1;
  const date = item.publish_date || item.pubDate;
  if (date) score += 1;
  return score;
}
