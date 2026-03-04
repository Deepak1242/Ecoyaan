"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CheckoutSteps from "../../components/CheckoutSteps";
import { useCheckout, SHIPPING_FEE } from "../../context/CheckoutContext";

export default function PaymentPage() {
  const { cartItems, shippingAddress } = useCheckout();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  if (cartItems.length === 0 || !shippingAddress) {
    return (
      <div className="max-w-lg mx-auto text-center py-16">
        <p className="text-gray-500 mb-4">Your session has expired.</p>
        <button
          onClick={() => router.push("/shop")}
          className="text-green-700 font-medium underline"
        >
          Back to shop
        </button>
      </div>
    );
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product_price * item.quantity,
    0
  );
  const total = subtotal + SHIPPING_FEE;

  function handlePay() {
    setLoading(true);
    setTimeout(() => {
      router.push("/order-success");
    }, 1500);
  }

  return (
    <div className="max-w-lg mx-auto">
      <CheckoutSteps current={3} />
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Review & Pay</h1>

      <div className="space-y-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Order Items</h2>
          </div>
          <div className="px-6 py-4 space-y-3">
            {cartItems.map((item) => (
              <div key={item.product_id} className="flex justify-between text-sm">
                <span className="text-gray-600">
                  {item.product_name}{" "}
                  <span className="text-gray-400">× {item.quantity}</span>
                </span>
                <span className="font-medium text-gray-800">
                  ₹{item.product_price * item.quantity}
                </span>
              </div>
            ))}
            <div className="border-t border-gray-100 pt-3 space-y-1">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Shipping</span>
                <span>₹{SHIPPING_FEE}</span>
              </div>
              <div className="flex justify-between font-semibold text-gray-900">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Delivering to</h2>
          </div>
          <div className="px-6 py-4 text-sm text-gray-600 space-y-1">
            <p className="font-medium text-gray-800">{shippingAddress.fullName}</p>
            <p>{shippingAddress.email}</p>
            <p>{shippingAddress.phone}</p>
            <p>
              {shippingAddress.city}, {shippingAddress.state} –{" "}
              {shippingAddress.pinCode}
            </p>
          </div>
        </div>

        <button
          onClick={handlePay}
          disabled={loading}
          className="w-full mt-2 bg-green-700 hover:bg-green-800 disabled:bg-green-400 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            <>🔒 Pay Securely ₹{total}</>
          )}
        </button>

        <p className="text-center text-xs text-gray-400">
          Simulated payment — no real transaction will occur
        </p>
      </div>
    </div>
  );
}
