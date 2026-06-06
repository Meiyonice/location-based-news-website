import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { enrichArticle } from "../store/slices/articleMetadataSlice";

const CONCURRENCY = 3;
const PROCESSED_URLS_KEY = "opencode_reader_processed";

function getProcessedUrls() {
  try {
    const raw = sessionStorage.getItem(PROCESSED_URLS_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function saveProcessedUrl(url) {
  try {
    const set = getProcessedUrls();
    set.add(url);
    sessionStorage.setItem(PROCESSED_URLS_KEY, JSON.stringify([...set]));
  } catch {
  }
}

export function useArticleReader(articles) {
  const dispatch = useDispatch();
  const metadata = useSelector((state) => state.articleMetadata?.metadata || {});
  const processingRef = useRef(false);

  useEffect(() => {
    if (!Array.isArray(articles) || articles.length === 0) return;
    if (processingRef.current) return;

    const processed = getProcessedUrls();
    const queue = articles.filter((a) => {
      const url = a?.url || a?.link;
      if (!url) return false;
      if (metadata[url]?.enriched) return false;
      if (processed.has(url)) return false;
      const text = a?.text || a?.content || "";
      if (text && text.length > 200) return false;
      return true;
    });

    if (queue.length === 0) return;

    processingRef.current = true;

    async function processQueue() {
      for (let i = 0; i < queue.length; i += CONCURRENCY) {
        const batch = queue.slice(i, i + CONCURRENCY);
        await Promise.allSettled(
          batch.map(async (article) => {
            const url = article?.url || article?.link;
            await dispatch(enrichArticle(article));
            saveProcessedUrl(url);
          }),
        );
      }
      processingRef.current = false;
    }

    processQueue();
  }, [articles, dispatch, metadata]);
}
