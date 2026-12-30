"use client";

import { useState } from "react";
import { Provider } from "react-redux";
import { products } from "../catalog";
import { makeStore, addToCart, useAppDispatch } from "../cart/store";
import { currency } from "../cart/model";
import Cart from "../cart/Cart";
import Image from "next/image";

function Catalog() {
  const dispatch = useAppDispatch();
  const [query, setQuery] = useState("");
  const results = products.filter(product =>
    product.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Products</h1>
        <form action="/api/logout" method="post" className="order-1">
          <button type="submit" className="cursor-pointer rounded-lg bg-rose-700 px-4 py-2 font-semibold text-white hover:bg-rose-800">
            Logout
          </button>
        </form>
        <input type="search" aria-label="Search products" placeholder="Search products..."
          className="order-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 sm:order-none sm:ml-auto sm:w-auto"
          value={query} onChange={event => setQuery(event.target.value)} />
      </div>
      {!results.length && <p>No matching products. Try a different search.</p>}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {results.map(product => (
          <article key={product.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <Image unoptimized src={product.image} alt={product.name} width={400} height={300}
              className="aspect-[4/3] w-full object-cover" />
            <div className="p-4">
              <h2 className="font-semibold">{product.name}</h2>
              <p className="mt-1 text-slate-600">{currency.format(product.price)}</p>
              <button className="mt-4 w-full rounded-lg bg-teal-800 py-2 font-medium text-white hover:bg-teal-900"
                onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Products() {
  const [store] = useState(makeStore);
  return (
    <Provider store={store}>
      <main className="min-h-screen bg-slate-100 text-slate-900">
        <div className="mx-auto grid max-w-7xl items-start gap-7 p-5 md:p-8 lg:grid-cols-[1fr_340px]">
          <Catalog />
          <Cart />
        </div>
      </main>
    </Provider>
  );
}
