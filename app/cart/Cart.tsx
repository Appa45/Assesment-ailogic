import type { CartItem } from "../types";
import { currency } from "./model";
import {
  clearCart, decrease, increase, removeProduct, selectItems,
  selectTotals, useAppDispatch, useAppSelector,
} from "./store";

export default function Cart() {
  const dispatch = useAppDispatch();
  const items: CartItem[] = useAppSelector(selectItems);
  const { quantity, amount } = useAppSelector(selectTotals);

  return (
    <aside className="rounded-2xl bg-white p-5 shadow-sm lg:sticky lg:top-6 lg:max-h-[90vh] lg:overflow-auto">
      <header className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Your cart</h2>
        <button disabled={!items.length} className="text-sm text-rose-700 disabled:text-gray-400"
          onClick={() => dispatch(clearCart())}>Clear cart</button>
      </header>
      {!items.length && <p className="py-8 text-slate-500">Your cart is empty.</p>}
      <ul className="divide-y divide-slate-100">
        {items.map(item => (
          <li key={item.id} className="py-4">
            <div className="flex justify-between gap-2 font-medium">
              <span>{item.name}</span>
              <span>{currency.format(item.price * item.quantity)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center rounded-lg border border-slate-200">
                <button className="size-9 disabled:opacity-30" disabled={item.quantity === 1}
                  aria-label={`Decrease ${item.name}`} onClick={() => dispatch(decrease(item.id))}>-</button>
                <span className="min-w-6 text-center">{item.quantity}</span>
                <button className="size-9" aria-label={`Increase ${item.name}`}
                  onClick={() => dispatch(increase(item.id))}>+</button>
              </div>
              <button className="text-sm text-rose-700" aria-label={`Remove ${item.name}`}
                onClick={() => dispatch(removeProduct(item.id))}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <footer aria-live="polite" className="space-y-2 border-t border-slate-200 pt-4">
        <p className="flex justify-between">Total quantity <span>{quantity}</span></p>
        <p className="flex justify-between text-lg font-bold">Total amount <span>{currency.format(amount)}</span></p>
      </footer>
    </aside>
  );
}
