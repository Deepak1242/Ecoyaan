import { ecoProducts } from "../../lib/data";
import ProductCard from "../../components/ProductCard";

export default function ShopPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Eco-Friendly Products</h1>
        <p className="text-gray-500 text-sm mt-1">
          Small swaps, big impact — {ecoProducts.length} products
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {ecoProducts.map((product) => (
          <ProductCard key={product.product_id} product={product} />
        ))}
      </div>
    </div>
  );
}
