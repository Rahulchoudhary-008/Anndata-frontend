// Calculation functions for order summary
export const getSubtotal = (cartItems) => {
  return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
};

export const getHandlingCharge = (cartItems) => {
  const subtotal = getSubtotal(cartItems);
  // ₹20 fixed handling charge for all orders
  return subtotal > 0 ? 20 : 0;
};

export const getGST = (cartItems) => {
  const subtotal = getSubtotal(cartItems);
  return Math.round(subtotal * 0.18); // 18% GST
};

export const getGrandTotal = (cartItems) => {
  const subtotal = getSubtotal(cartItems);
  const handling = getHandlingCharge(cartItems);
  const gst = getGST(cartItems);
  return subtotal + handling + gst;
};

// Keep your existing getTotalPrice function if needed elsewhere
export const getTotalPrice = (cartItems) => {
  return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
};