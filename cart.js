let cart = [];
function addToCart(product) {
  cart.push(product);
  console.log("Cart:", cart);
}
function total() {
  return cart.reduce((sum, p) => sum + p.price, 0);
}
