"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CheckoutSteps from "../../components/CheckoutSteps";
import StickyStepActions from "../../components/StickyStepActions";
import { useCheckout, SHIPPING_FEE } from "../../context/CheckoutContext";

export default function PaymentPage() {
  const { cartItems, shippingAddress, hydrated } = useCheckout();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl pb-32">
        <CheckoutSteps current={3} />
        <div className="rounded-[28px] border border-white/70 bg-white/85 p-8 shadow-[0_24px_70px_-36px_rgba(15,23,42,0.35)]">
          <div className="h-6 w-36 animate-pulse rounded-full bg-stone-200" />
          <div className="mt-5 h-24 animate-pulse rounded-3xl bg-stone-100" />
          <div className="mt-4 h-36 animate-pulse rounded-3xl bg-stone-100" />
        </div>
      </div>
    );
  }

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
    <div className="mx-auto max-w-3xl pb-32">
      <CheckoutSteps current={3} />
      <div className="mb-6 rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-[0_24px_70px_-36px_rgba(15,23,42,0.35)]">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
          Final review
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-stone-900">Review your order before payment</h1>
        <p className="mt-2 text-sm text-stone-500">
          Your selected address and cart summary are locked in here so the last step stays simple.
        </p>
      </div>

      <div className="space-y-5">
        <div className="bg-white rounded-[28px] shadow-[0_24px_70px_-36px_rgba(15,23,42,0.35)] border border-white/70 overflow-hidden">
          <div className="px-6 py-5 border-b border-stone-100 flex items-center justify-between gap-3">
            <h2 className="font-semibold text-gray-800">Order Items</h2>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              {cartItems.length} items
            </span>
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
            <div className="border-t border-stone-100 pt-4 space-y-2">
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

        <div className="bg-white rounded-[28px] shadow-[0_24px_70px_-36px_rgba(15,23,42,0.35)] border border-white/70 overflow-hidden">
          <div className="px-6 py-5 border-b border-stone-100 flex items-center justify-between gap-3">
            <h2 className="font-semibold text-gray-800">Delivering to</h2>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
              {shippingAddress.label}
            </span>
          </div>
          <div className="px-6 py-5 text-sm text-gray-600 space-y-1">
            <p className="font-medium text-gray-800">{shippingAddress.fullName}</p>
            <p>{shippingAddress.email}</p>
            <p>{shippingAddress.phone}</p>
            <p>{shippingAddress.addressLine}</p>
            {shippingAddress.landmark ? <p>{shippingAddress.landmark}</p> : null}
            <p>
              {shippingAddress.city}, {shippingAddress.state} - {" "}
              {shippingAddress.pinCode}
            </p>
          </div>
        </div>
      </div>

      <StickyStepActions
        backHref="/checkout"
        backLabel="Back"
        nextLabel={`Pay Securely ₹${total}`}
        onNext={handlePay}
        nextLoading={loading}
        summary={`Amount payable: ₹${total}`}
        helperText="Simulated payment only. No real transaction will occur."
      />
    </div>
  );
}
