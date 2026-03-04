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
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
      <div className="bg-gray-50 aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.product_name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-[11px] text-green-700 font-medium uppercase tracking-wider mb-1">
          {product.category}
        </span>
        <p className="text-sm font-semibold text-gray-800 leading-snug flex-1">
          {product.product_name}
        </p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-gray-900 font-bold">₹{product.product_price}</span>
          <button
            onClick={handleAdd}
            className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-all
              ${
                added
                  ? "bg-green-100 text-green-700"
                  : inCart
                  ? "bg-green-700 text-white hover:bg-green-800"
                  : "bg-gray-900 text-white hover:bg-gray-700"
              }`}
          >
            {added ? "Added ✓" : inCart ? `In cart (${inCart.quantity})` : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
