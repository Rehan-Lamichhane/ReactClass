// ============================================================================
//  cart.js  —  THE CART LOGIC  (
// ----------------------------------------------------------------------------
//  The cart is an ARRAY OF OBJECTS
// ============================================================================

// ---- MAP  (TODO) -----------------------------------------------------------
// Give every cart line a `subtotal` (price × quantity).
// Hint: cart.map(item => ({ ...item, subtotal: /* price × qty */ }))
// Remember: map returns a NEW array of the SAME length (slide 12).
export function withSubtotals(cart) {
  // TODO: return each line with a real subtotal.
  console.log("Cart: ", cart);
  return cart.map((item) => {
    return { ...item, subtotal: item.price * item.qty };
  });
}

// ---- REDUCE  (TODO) --------------------------------------------------------
// Fold every subtotal into ONE number — the order total.
// Hint: reduce over withSubtotals(cart); start the running total at 0.
//   lines.reduce((total, line) => total + line.subtotal, 0)
export function cartTotal(cart) {
  // TODO: reduce the line subtotals down to a single number.
  const total = withSubtotals(cart).reduce((total, line) => {
    return total + line.subtotal;
  }, 0);
  return total;
}

// ---- REDUCE  (TODO) --------------------------------------------------------
// The cart badge number = total items = the SUM OF QUANTITIES.
// (cart.length is wrong once someone adds 2 of the same thing — fix that!)
// Hint: cart.reduce((count, item) => count + item.qty, 0)
export function cartItemCount(cart) {
  // TODO: reduce to the total quantity across all lines.
  return cart.reduce((count, item) => {
    return count + item.qty;
  }, 0);
}

// ============================================================================
//  Already done for you — the immutable update pattern from slide 28.
//  Read these: update = map + spread, remove = filter.
// ============================================================================

export function addToCart(cart, product) {
  console.log("Cart: ", cart);
  const extItem = cart.find((item) => item.id === product.id);
  if (extItem) {
    return cart.map((item) =>
      item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
    );
  }
  return [...cart, { ...product, qty: 1 }];
}

export function setQty(cart, id, qty) {
  return cart.map((item) =>
    item.id === id ? { ...item, qty: Math.max(1, qty) } : item,
  );
}

export function removeFromCart(cart, id) {
  return cart.filter((item) => item.id !== id);
}
