import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {} // { [productId]: { product, quantity } }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const id = product.id;
      if (!state.items[id]) {
        state.items[id] = { product, quantity: 1 };
      } else {
        state.items[id].quantity += 1;
      }
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      delete state.items[id];
    },
    incrementQty: (state, action) => {
      const id = action.payload;
      if (state.items[id]) state.items[id].quantity += 1;
    },
    decrementQty: (state, action) => {
      const id = action.payload;
      if (state.items[id] && state.items[id].quantity > 1) {
        state.items[id].quantity -= 1;
      }
    },
    clearCart: (state) => {
      state.items = {};
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  incrementQty,
  decrementQty,
  clearCart
} = cartSlice.actions;

export const selectCartItems = (state) => Object.values(state.cart.items);
export const selectCartTotal = (state) =>
  Object.values(state.cart.items).reduce(
    (sum, it) => sum + it.product.price * it.quantity,
    0
  );
export default cartSlice.reducer;
