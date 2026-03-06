import { ecoProducts } from "../../lib/data";
import ProductCard from "../../components/ProductCard";

export default function ShopPage() {
  const categories = [...new Set(ecoProducts.map((product) => product.category))];
  const startingPrice = Math.min(...ecoProducts.map((product) => product.product_price));

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[36px] border border-white/70 bg-white/86 shadow-[0_28px_90px_-44px_rgba(15,23,42,0.35)]">
        <div className="grid gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
              Conscious marketplace
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-stone-950 sm:text-5xl">
              Everyday upgrades that look refined and waste less.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-600">
              Discover compact swaps for home, kitchen, and daily carry. Each pick is chosen to make sustainable habits feel practical and elevated.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-stone-200 bg-stone-50/90 px-4 py-2 text-sm font-medium text-stone-600"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-[28px] bg-emerald-50 p-5 text-emerald-950 shadow-[0_18px_48px_-34px_rgba(4,120,87,0.45)]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">
                Curated picks
              </p>
              <p className="mt-3 text-3xl font-semibold">{ecoProducts.length}</p>
              <p className="mt-2 text-sm text-emerald-900/70">Small catalog, sharper choices, less noise.</p>
            </div>
            <div className="rounded-[28px] bg-stone-900 p-5 text-white shadow-[0_18px_48px_-34px_rgba(15,23,42,0.6)]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                Entry point
              </p>
              <p className="mt-3 text-3xl font-semibold">₹{startingPrice}</p>
              <p className="mt-2 text-sm text-white/70">Easy starter products for everyday low-waste routines.</p>
            </div>
            <div className="rounded-[28px] bg-amber-50 p-5 text-amber-950 shadow-[0_18px_48px_-34px_rgba(217,119,6,0.35)]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700">
                Categories
              </p>
              <p className="mt-3 text-3xl font-semibold">{categories.length}</p>
              <p className="mt-2 text-sm text-amber-900/70">Built around routines, not novelty.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[32px] border border-white/70 bg-white/80 px-6 py-6 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.28)] sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-400">
              Shop all products
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-stone-950">Made to be useful, not disposable</h2>
          </div>
          <p className="max-w-lg text-sm leading-6 text-stone-500">
            Browse a focused collection of low-waste essentials with clean pricing and quick add-to-cart actions.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {ecoProducts.map((product) => (
          <ProductCard key={product.product_id} product={product} />
        ))}
      </div>
    </div>
  );
}
