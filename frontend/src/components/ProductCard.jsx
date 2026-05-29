import { Eye, ShoppingCart, Zap } from "lucide-react";
import ProductImage from "./ProductImage.jsx";
import RatingStars from "./RatingStars.jsx";

export default function ProductCard({ product, onAddToCart, onBuyNow, onView }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-premium transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-glow dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-500/70">
      <button
        type="button"
        className="relative block h-56 overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-emerald-50 text-left dark:from-slate-800 dark:via-slate-900 dark:to-cyan-950"
        onClick={() => onView(product)}
        aria-label={`View details for ${product.name}`}
      >
        <span className="absolute left-4 top-4 z-10 rounded-full bg-amber-400 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-950 shadow">
          {product.badge}
        </span>
        <ProductImage
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain p-8 transition duration-500 group-hover:scale-105"
        />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
              {product.technology}
            </p>
            <h3 className="mt-2 line-clamp-2 text-lg font-black leading-snug text-slate-950 dark:text-white">
              {product.name}
            </h3>
          </div>
          <span className="shrink-0 rounded-xl bg-slate-100 px-3 py-2 text-sm font-black text-slate-800 dark:bg-slate-800 dark:text-slate-100">
            {product.capacity}
          </span>
        </div>

        <RatingStars rating={product.rating} reviews={product.reviews} />

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {product.description}
        </p>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
              Starting at
            </p>
            <p className="text-2xl font-black text-slate-950 dark:text-white">
              {product.price}
            </p>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-cyan-500/60 dark:hover:bg-slate-800"
            onClick={() => onView(product)}
            aria-label={`Open ${product.name} details`}
          >
            <Eye size={18} />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button type="button" className="primary-button" onClick={() => onBuyNow(product)}>
            <Zap size={17} />
            Buy Now
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => onAddToCart(product)}
          >
            <ShoppingCart size={17} />
            Add Cart
          </button>
        </div>
      </div>
    </article>
  );
}
