import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import favouriteSliceReducer from "./favouriteSlice";
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    favourites: favouriteSliceReducer,
  },
});
