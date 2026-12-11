function searchProducts(products, q) {
  const term = q.toLowerCase().trim();
  if (!term) return products;
  return products.filter(p => p.name.toLowerCase().includes(term));
}
