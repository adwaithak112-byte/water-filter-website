import ProductCard from "./ProductCard.jsx";
import SkeletonCard from "./SkeletonCard.jsx";

export default function ProductGrid({
  products,
  isLoading,
  onAddToCart,
  onBuyNow,
  onView,
}) {
  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-premium dark:border-slate-700 dark:bg-slate-900">
        <h3 className="text-xl font-black text-slate-950 dark:text-white">
          No purifiers found
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          Try clearing filters or searching by brand, capacity, or purification
          technology.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onBuyNow={onBuyNow}
          onView={onView}
        />
      ))}
    </div>
  );
}
