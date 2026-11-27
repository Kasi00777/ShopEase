import { configureStore, createSlice } from '@reduxjs/toolkit';

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

const shopSlice = createSlice({
  name: 'shop',
  initialState: {
    cart: readStorage('shopease-cart', []),
    wishlist: readStorage('shopease-wishlist', []),
    orders: readStorage('shopease-orders', []),
  },
  reducers: {
    addToCart(state, action) {
      const { product, quantity = 1 } = action.payload;
      const existing = state.cart.find((item) => item.id === product.id);
      if (existing) existing.quantity = Math.min(existing.quantity + quantity, product.stock);
      else state.cart.push({ ...product, quantity: Math.min(quantity, product.stock) });
    },
    changeQuantity(state, action) {
      const { id, amount } = action.payload;
      const item = state.cart.find((entry) => entry.id === id);
      if (item) item.quantity = Math.max(1, Math.min(item.quantity + amount, item.stock));
    },
    removeFromCart(state, action) {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },
    clearCart(state) {
      state.cart = [];
    },
    toggleWishlist(state, action) {
      const product = action.payload;
      const index = state.wishlist.findIndex((item) => item.id === product.id);
      if (index >= 0) state.wishlist.splice(index, 1);
      else state.wishlist.push(product);
    },
    createOrder(state, action) {
      state.orders.unshift(action.payload);
    },
  },
});

export const { addToCart, changeQuantity, removeFromCart, clearCart, toggleWishlist, createOrder } = shopSlice.actions;
export const store = configureStore({ reducer: { shop: shopSlice.reducer } });

store.subscribe(() => {
  const { cart, wishlist, orders } = store.getState().shop;
  localStorage.setItem('shopease-cart', JSON.stringify(cart));
  localStorage.setItem('shopease-wishlist', JSON.stringify(wishlist));
  localStorage.setItem('shopease-orders', JSON.stringify(orders));
});
