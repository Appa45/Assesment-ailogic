import { configureStore, createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import type { Product } from "../types";
import { addProduct, calculateTotals, changeQuantity, type CartState } from "./model";

const initialState: CartState = { items: [] };

const cart = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state: CartState, action: PayloadAction<Product>) {
      addProduct(state.items, action.payload);
    },
    increase(state: CartState, action: PayloadAction<number>) {
      changeQuantity(state.items, action.payload, 1);
    },
    decrease(state: CartState, action: PayloadAction<number>) {
      changeQuantity(state.items, action.payload, -1);
    },
    removeProduct(state: CartState, action: PayloadAction<number>) {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearCart() {
      return initialState;
    },
  },
});

export const { addToCart, increase, decrease, removeProduct, clearCart } = cart.actions;
export const makeStore = () => configureStore({ reducer: { cart: cart.reducer } });
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
export const selectItems = (state: RootState) => state.cart.items;
export const selectTotals = createSelector(selectItems, calculateTotals);
