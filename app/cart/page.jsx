import { mockCart } from "../../lib/cartData";
import CheckoutSteps from "../../components/CheckoutSteps";
import CartClient from "../../components/CartClient";

export default function CartPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <CheckoutSteps current={1} />
      <div className="mb-6 rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-[0_24px_70px_-36px_rgba(15,23,42,0.35)]">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
          Review cart
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-stone-900">Everything you picked, in one place</h1>
        <p className="mt-2 text-sm text-stone-500">
          Adjust quantities, check totals, and move forward when the order looks right.
        </p>
      </div>
      <CartClient initialData={mockCart} />
    </div>
  );
}
