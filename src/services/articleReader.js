const CORS_PROXIES = [
  (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  (url) => `https://corsproxy.io/?${encodeURIComponent(url)}`,
];

function extractTextFromHtml(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const article = doc.querySelector("article") || doc.querySelector("main") || doc.querySelector(".content") || doc.querySelector(".post-content") || doc.querySelector("#article-body") || doc.body;
  if (!article) return "";
  const paragraphs = article.querySelectorAll("p");
  const texts = [];
  for (const p of paragraphs) {
    const t = p.textContent.trim();
    if (t.length > 20) texts.push(t);
  }
  return texts.join("\n");
}

function stripTags(text) {
  return text.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

async function tryFetch(url, proxyFn) {
  const proxyUrl = proxyFn(url);
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(proxyUrl, { signal: controller.signal });
    clearTimeout(id);
    if (!res.ok) return null;
    const text = await res.text();
    return text;
  } catch {
    clearTimeout(id);
    return null;
  }
}

export async function fetchArticleContent(url) {
  if (!url || typeof url !== "string") return null;

  for (const proxyFn of CORS_PROXIES) {
    const html = await tryFetch(url, proxyFn);
    if (!html) continue;
    if (!html.includes("<html") && !html.includes("<div") && !html.includes("<p")) {
      const cleaned = stripTags(html);
      if (cleaned.length > 100) return cleaned;
      continue;
    }
    const extracted = extractTextFromHtml(html);
    if (extracted.length > 100) return extracted;
    const cleaned = stripTags(html);
    if (cleaned.length > 100) return cleaned;
  }

  return null;
}
