const KEY = "recentlyViewed";
function trackView(product) {
  const list = JSON.parse(localStorage.getItem(KEY) || "[]")
    .filter((p) => p.id !== product.id);
  list.unshift(product);
  localStorage.setItem(KEY, JSON.stringify(list.slice(0, 10)));
}
function getRecentlyViewed() {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}
