"use client";

import { useState } from "react";
import { useCheckout } from "../context/CheckoutContext";

export default function ProductCard({ product }) {
  const { addToCart, cartItems } = useCheckout();
  const [added, setAdded] = useState(false);

  const inCart = cartItems.find((i) => i.product_id === product.product_id);

  function handleAdd() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/70 bg-white/92 shadow-[0_24px_70px_-36px_rgba(15,23,42,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_80px_-34px_rgba(4,120,87,0.35)]">
      <div className="relative aspect-[4/4.2] overflow-hidden bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.65),transparent_52%),linear-gradient(180deg,#eef7f1_0%,#f8f6ef_100%)]">
        <div className="absolute left-4 top-4 z-10 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700 backdrop-blur">
          {product.category}
        </div>
        <img
          src={product.image}
          alt={product.product_name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="flex-1 text-base font-semibold leading-snug text-stone-900">
            {product.product_name}
          </p>
          <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-500">
            Eco pick
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-stone-500">
          Durable, low-waste essentials designed for everyday routines without the disposable clutter.
        </p>
        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-400">
              Price
            </p>
            <span className="mt-1 block text-2xl font-semibold text-stone-950">₹{product.product_price}</span>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
          <div className="text-xs font-medium text-stone-400">
            {inCart ? `${inCart.quantity} in cart` : "Ready to add"}
          </div>
          <button
            onClick={handleAdd}
            className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
              added
                ? "bg-emerald-100 text-emerald-800"
                : inCart
                ? "bg-emerald-700 text-white hover:bg-emerald-800"
                : "bg-stone-900 text-white hover:bg-stone-700"
            }`}
          >
            {added ? "Added ✓" : inCart ? "Add another" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
