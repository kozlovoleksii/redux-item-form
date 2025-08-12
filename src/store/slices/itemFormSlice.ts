import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ItemFormState } from "../../types";

const initialState: ItemFormState = {
  id: "",
  name: "",
  amount: undefined,
  price: undefined,
};

 const itemFormSlice = createSlice({
    name:"itemForm",
    initialState,
    reducers: {
        setItemName(state, action:PayloadAction<string>){
            state.name = action.payload
        },
        setItemAmount(state, action:PayloadAction<number | undefined>){
            state.amount = action.payload
        },
        setItemPrice(state, action:PayloadAction<number | undefined>){
            state.price = action.payload
        },
        resetItemForm(){
            return initialState;
        }
    }
})

export const {setItemName, setItemAmount, setItemPrice, resetItemForm} = itemFormSlice.actions
export const itemFormReducer = itemFormSlice.reducer