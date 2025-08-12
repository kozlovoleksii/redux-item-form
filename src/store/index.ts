import { configureStore } from "@reduxjs/toolkit";
import { itemFormReducer } from "./slices/itemFormSlice";
import { itemsReducer } from "./slices/itemsSlice";


export const store = configureStore({
    reducer: {
        items:itemsReducer,
        itemForm:itemFormReducer
    }
})

export type StoreType = ReturnType<typeof store.getState>