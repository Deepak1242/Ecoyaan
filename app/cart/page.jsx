import { mockCart } from "../../lib/cartData";
import CheckoutSteps from "../../components/CheckoutSteps";
import CartClient from "../../components/CartClient";

export default function CartPage() {
  return (
    <div className="max-w-lg mx-auto">
      <CheckoutSteps current={1} />
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h1>
      <CartClient initialData={mockCart} />
    </div>
  );
}
