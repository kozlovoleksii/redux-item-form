import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { Item, Items } from "../../types";

const itemsSlice = createSlice({
  name: "items",
  initialState: {
    searchString: "",
    items: [] as Items,
  },
  reducers: {
    setSearchString(state, action) {
      state.searchString = action.payload;
    },

    addItem(state, action: PayloadAction<Item>) {
      state.items.push({
        name: action.payload.name,
        amount: action.payload.amount,
        price: action.payload.price,
        id: nanoid(),
      });
    },

    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { setSearchString, addItem, removeItem } = itemsSlice.actions;
export const itemsReducer = itemsSlice.reducer;
