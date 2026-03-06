"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCheckout } from "../../context/CheckoutContext";

export default function OrderSuccessPage() {
  const { shippingAddress } = useCheckout();
  const router = useRouter();
  const [orderId] = useState(`ECO-${Math.floor(100000 + Math.random() * 900000)}`);

  return (
    <div className="mx-auto max-w-3xl py-8">
      <div className="overflow-hidden rounded-[32px] border border-white/70 bg-white/90 p-8 text-center shadow-[0_28px_90px_-40px_rgba(15,23,42,0.35)] sm:p-10">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 shadow-[0_20px_48px_-26px_rgba(4,120,87,0.45)]">
          <svg
            className="h-9 w-9 text-green-700"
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

        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
          Order confirmed
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-stone-950 sm:text-4xl">Your order is successfully placed</h1>
        <p className="mt-3 text-sm text-stone-500">Order ID: {orderId}</p>

        {shippingAddress && (
          <p className="mt-3 text-sm text-stone-500">
            Confirmation sent to{" "}
            <span className="font-medium text-stone-700">{shippingAddress.email}</span>
          </p>
        )}

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-stone-600">
          Thank you for shopping with Ecoyaan. Your eco-friendly products are on
          their way!
        </p>

        <div className="mt-8 grid gap-4 rounded-[28px] bg-stone-50/80 p-5 text-left sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">Status</p>
            <p className="mt-2 text-sm font-semibold text-stone-900">Confirmed</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">Delivery to</p>
            <p className="mt-2 text-sm font-semibold text-stone-900">{shippingAddress?.label ?? "Selected address"}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">Next step</p>
            <p className="mt-2 text-sm font-semibold text-stone-900">We will keep you posted</p>
          </div>
        </div>

        <button
          onClick={() => router.push("/shop")}
          className="mt-8 rounded-full bg-emerald-700 px-8 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_-22px_rgba(4,120,87,0.75)] transition hover:bg-emerald-800"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
