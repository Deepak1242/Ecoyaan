"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCheckout } from "../context/CheckoutContext";

export default function Navbar() {
  const { cartCount } = useCheckout();
  const pathname = usePathname();

  const navLinks = [
    { href: "/shop", label: "Shop" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/shop" className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-xl shadow-[0_16px_40px_-24px_rgba(4,120,87,0.55)]">
            🌿
          </span>
          <div className="min-w-0">
            <span className="block text-lg font-bold tracking-tight text-emerald-800">
              Ecoyaan
            </span>
            <span className="block text-xs font-medium uppercase tracking-[0.22em] text-stone-400">
              Thoughtful daily essentials
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                pathname === link.href
                  ? "bg-emerald-700 text-white shadow-[0_18px_40px_-24px_rgba(4,120,87,0.8)]"
                  : "text-stone-500 hover:bg-white hover:text-stone-900"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-2 text-sm font-semibold text-stone-700 shadow-[0_14px_32px_-26px_rgba(15,23,42,0.45)] transition hover:border-stone-300 hover:text-stone-900"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
              />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 ? (
              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-emerald-700 px-1.5 text-[11px] font-bold text-white">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            ) : null}
          </Link>
        </nav>
      </div>
    </header>
  );
}
