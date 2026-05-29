import { Sparkles } from "lucide-react";
import ProductImage from "./ProductImage.jsx";
import RatingStars from "./RatingStars.jsx";

export default function FeaturedProducts({ products, onView }) {
  return (
    <section id="featured" className="container-shell py-8 sm:py-10">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="flex items-center gap-2 text-sm font-black uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
            <Sparkles size={17} />
            Featured products
          </p>
          <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white sm:text-3xl">
            Top picks for homes and offices
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          Fast-selling purifiers selected for value, ratings, capacity and multi-stage
          purification technology.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => onView(product)}
            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-premium transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-glow dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-500/70"
          >
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-cyan-50 to-emerald-50 dark:from-slate-800 dark:to-cyan-950">
              <ProductImage
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain p-3 transition group-hover:scale-105"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-black text-slate-950 dark:text-white">
                {product.name}
              </p>
              <p className="mt-1 text-lg font-black text-cyan-700 dark:text-cyan-300">
                {product.price}
              </p>
              <RatingStars rating={product.rating} reviews={product.reviews} compact />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
