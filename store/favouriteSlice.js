import { createSlice } from "@reduxjs/toolkit";

// create the initial state
const initialState = {
  items: [],
};

// create the slice
const favouriteSlice = createSlice({
  name: "favourites",
  initialState,

  reducers: {
    toggleFavourites: (state, action) => {
      const product = action.payload;
      // if its there remove it, if its not there, add it
      const existingItem = state.items.find((item) => item.id === product.id);

      if (!existingItem) {
        state.items.push(product);
      } else {
        state.items = state.items.filter((item) => item.id !== product.id);
      }
    },

    clearFavourites: (state) => {
      state.items = [];
    },
  },
});

export const { toggleFavourites, clearFavourites } = favouriteSlice.actions;
export default favouriteSlice.reducer;
