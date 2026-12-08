function filterByPrice(products, min, max) {
  return products.filter(p => p.price >= min && p.price <= max);
}
function sortByPrice(products, order = "asc") {
  return [...products].sort((a, b) =>
    order === "asc" ? a.price - b.price : b.price - a.price
  );
}
