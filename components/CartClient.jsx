"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCheckout, SHIPPING_FEE } from "../context/CheckoutContext";

export default function CartClient({ initialData }) {
  const { cartItems, seedCart, removeFromCart, updateQuantity } = useCheckout();
  const router = useRouter();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (cartItems.length === 0 && initialData?.cartItems?.length > 0) {
      seedCart(initialData.cartItems);
    }
    setInitialized(true);
  }, []);

  const displayItems = initialized ? cartItems : (initialData?.cartItems ?? []);
  const subtotal = displayItems.reduce(
    (sum, item) => sum + item.product_price * item.quantity,
    0
  );
  const discount = initialData?.discount_applied ?? 0;
  const total = subtotal + SHIPPING_FEE - discount;

  if (displayItems.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-4xl mb-4">🛒</p>
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 text-sm mb-6">Add some eco-friendly products to get started.</p>
        <Link
          href="/shop"
          className="inline-block bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            Your Cart ({displayItems.length} {displayItems.length === 1 ? "item" : "items"})
          </h2>
        </div>
        <div className="px-6">
          {displayItems.map((item) => (
            <div
              key={item.product_id}
              className="flex gap-4 py-4 border-b border-gray-100 last:border-0"
            >
              <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.product_name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 text-sm leading-snug">
                  {item.product_name}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                    className="w-6 h-6 rounded border border-gray-200 text-gray-600 text-sm flex items-center justify-center hover:bg-gray-50"
                  >
                    −
                  </button>
                  <span className="text-sm font-medium w-4 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                    className="w-6 h-6 rounded border border-gray-200 text-gray-600 text-sm flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item.product_id)}
                    className="ml-1 text-gray-400 hover:text-red-500 text-xs transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="font-semibold text-gray-800">
                  ₹{item.product_price * item.quantity}
                </p>
                <p className="text-gray-400 text-xs">₹{item.product_price} each</p>
              </div>
            </div>
          ))}
        </div>
        <div className="px-6 py-4 bg-gray-50 space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm text-green-700">
              <span>Discount</span>
              <span>- ₹{discount}</span>
            </div>
          )}
          <div className="flex justify-between text-sm text-gray-600">
            <span>Shipping</span>
            <span>₹{SHIPPING_FEE}</span>
          </div>
          <div className="flex justify-between font-semibold text-gray-900 pt-2 border-t border-gray-200">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => router.push("/checkout")}
        className="w-full mt-6 bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-xl transition-colors"
      >
        Proceed to Checkout
      </button>
    </div>
  );
}
