function calculateTotal(cart, taxRate = 0.05) {
  const subtotal = cart.reduce((s, p) => s + p.price * p.qty, 0);
  const tax = subtotal * taxRate;
  return { subtotal, tax, total: subtotal + tax };
}
