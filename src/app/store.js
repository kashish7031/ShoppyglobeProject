import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../features/cart/cartSlice.js';
import searchReducer from '../features/search/searchSlice.js';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    search: searchReducer
  }
});

export default store;
