const coupons = { SAVE10: 0.1, SAVE20: 0.2 };
function applyCoupon(subtotal, code) {
  const rate = coupons[code?.toUpperCase()];
  if (!rate) return { discount: 0, total: subtotal, applied: false };
  const discount = subtotal * rate;
  return { discount, total: subtotal - discount, applied: true };
}
