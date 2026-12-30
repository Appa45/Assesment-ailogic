import type { CartItem, Product } from "../types";

export interface CartState {
  items: CartItem[];
}

export function addProduct(items: CartItem[], product: Product) {
  const item = items.find(entry => entry.id === product.id);
  if (item) item.quantity++;
  else items.push({ ...product, quantity: 1 });
}

export function changeQuantity(items: CartItem[], id: number, delta: 1 | -1) {
  const item = items.find(entry => entry.id === id);
  if (item) item.quantity = Math.max(1, item.quantity + delta);
}

export function calculateTotals(items: CartItem[]) {
  return items.reduce((totals, item) => ({
    quantity: totals.quantity + item.quantity,
    amount: totals.amount + item.price * item.quantity,
  }), { quantity: 0, amount: 0 });
}

export const currency = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});
