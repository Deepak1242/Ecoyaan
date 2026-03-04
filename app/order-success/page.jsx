"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCheckout } from "../../context/CheckoutContext";

export default function OrderSuccessPage() {
  const { shippingAddress } = useCheckout();
  const router = useRouter();
  const [orderId] = useState(`ECO-${Math.floor(100000 + Math.random() * 900000)}`);

  return (
    <div className="max-w-lg mx-auto text-center py-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-10">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-green-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Successful!</h1>
        <p className="text-gray-500 text-sm mb-1">Order ID: {orderId}</p>

        {shippingAddress && (
          <p className="text-gray-500 text-sm mb-6">
            Confirmation sent to{" "}
            <span className="text-gray-700 font-medium">{shippingAddress.email}</span>
          </p>
        )}

        <p className="text-gray-600 text-sm mb-8">
          Thank you for shopping with Ecoyaan. Your eco-friendly products are on
          their way!
        </p>

        <button
          onClick={() => router.push("/shop")}
          className="bg-green-700 hover:bg-green-800 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
