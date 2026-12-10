let wishlist = [];
function toggleWishlist(product) {
  const idx = wishlist.findIndex(p => p.id === product.id);
  if (idx > -1) wishlist.splice(idx, 1);
  else wishlist.push(product);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}
