import Image from "next/image";

export default function CartItem({ item }) {
  return (
    <div className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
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
        <p className="text-gray-500 text-xs mt-1">Qty: {item.quantity}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="font-semibold text-gray-800">
          ₹{item.product_price * item.quantity}
        </p>
        <p className="text-gray-400 text-xs">₹{item.product_price} each</p>
      </div>
    </div>
  );
}
