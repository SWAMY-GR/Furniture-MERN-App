import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';

import { 
  OneblogApi, 
  ReviewApi, 
  blogsApi, 
  oneproductsApi, 
  productApi 
} from './services/productApi';

import CartSlice from './services/CartSlice';
import favSlice from './services/FavSlice';
import SignApi from './services/SignApi';

// ⭐ NEW IMPORT
import { orderApi } from './services/orderApi';

export const store = configureStore({
  reducer: {
    Cart: CartSlice,
    Fav: favSlice,

    // existing APIs
    [productApi.reducerPath]: productApi.reducer,
    [oneproductsApi.reducerPath]: oneproductsApi.reducer,
    [blogsApi.reducerPath]: blogsApi.reducer,
    [OneblogApi.reducerPath]: OneblogApi.reducer,
    [SignApi.reducerPath]: SignApi.reducer,
    [ReviewApi.reducerPath]: ReviewApi.reducer,

    // ⭐ NEW ORDER API REDUCER
    [orderApi.reducerPath]: orderApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(productApi.middleware)
      .concat(oneproductsApi.middleware)
      .concat(blogsApi.middleware)
      .concat(OneblogApi.middleware)
      .concat(SignApi.middleware)
      .concat(ReviewApi.middleware)
      // ⭐ NEW ORDER API MIDDLEWARE
      .concat(orderApi.middleware),
});

setupListeners(store.dispatch);
