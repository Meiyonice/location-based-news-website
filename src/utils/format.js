export function titleCase(str) {
  if (!str || typeof str !== "string") return str || "";
  return str.replace(/\w\S*/g, (word) =>
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  );
}

export function sortByDate(arr, order) {
  if (!Array.isArray(arr) || arr.length === 0 || order === "newest") return arr;
  return [...arr].sort((a, b) => {
    const dateA = new Date(a.pubDate || a.publish_date || 0).getTime();
    const dateB = new Date(b.pubDate || b.publish_date || 0).getTime();
    return dateA - dateB;
  });
}
