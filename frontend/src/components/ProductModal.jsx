import { useEffect, useState } from "react";
import { CreditCard, ShoppingCart, Wallet, X, Zap } from "lucide-react";
import ProductImage from "./ProductImage.jsx";
import RatingStars from "./RatingStars.jsx";

const paymentOptions = [
  {
    value: "cod",
    label: "Cash on Delivery (COD)",
    icon: Wallet,
  },
  {
    value: "online",
    label: "Online Payment (UPI, Credit/Debit Card)",
    icon: CreditCard,
  },
];

export default function ProductModal({ product, onClose, onAddToCart, onBuyNow }) {
  const [paymentMethod, setPaymentMethod] = useState("cod");

  useEffect(() => {
    setPaymentMethod("cod");
  }, [product?.id]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950 sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 p-5 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
              Product details
            </p>
            <h2
              id="product-modal-title"
              className="mt-1 text-lg font-black text-slate-950 dark:text-white"
            >
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            onClick={onClose}
            aria-label="Close product details"
          >
            <X size={20} />
          </button>
        </div>

        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-cyan-50 via-white to-emerald-50 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-cyan-950">
            <ProductImage
              src={product.image}
              alt={product.name}
              className="h-[360px] w-full object-contain p-8"
            />
          </div>

          <div>
            <span className="inline-flex rounded-full bg-amber-400 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-950">
              {product.badge}
            </span>

            <h3 className="mt-4 text-3xl font-black leading-tight text-slate-950 dark:text-white">
              {product.name}
            </h3>
            <div className="mt-3">
              <RatingStars rating={product.rating} reviews={product.reviews} />
            </div>

            <p className="mt-5 text-4xl font-black text-cyan-700 dark:text-cyan-300">
              {product.price}
            </p>

            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">
              {product.description}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-black uppercase tracking-wide text-slate-400">
                  Capacity
                </p>
                <p className="mt-1 text-lg font-black text-slate-950 dark:text-white">
                  {product.capacity}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-black uppercase tracking-wide text-slate-400">
                  Technology
                </p>
                <p className="mt-1 text-lg font-black text-slate-950 dark:text-white">
                  {product.technology}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-black uppercase tracking-wide text-slate-400">
                Payment method
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {paymentOptions.map((option) => {
                  const Icon = option.icon;
                  const isSelected = paymentMethod === option.value;

                  return (
                    <label
                      key={option.value}
                      className={`flex min-h-20 cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                        isSelected
                          ? "border-cyan-500 bg-cyan-50 shadow-glow dark:border-cyan-400 dark:bg-cyan-950/40"
                          : "border-slate-200 bg-slate-50 hover:border-cyan-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-500/70"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`payment-method-${product.id}`}
                        value={option.value}
                        checked={isSelected}
                        onChange={() => setPaymentMethod(option.value)}
                        className="mt-1 h-4 w-4 accent-cyan-600"
                      />
                      <span className="flex min-w-0 gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-cyan-700 dark:bg-slate-950 dark:text-cyan-300">
                          <Icon size={18} />
                        </span>
                        <span className="text-sm font-black leading-5 text-slate-900 dark:text-white">
                          {option.label}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                className="primary-button"
                onClick={() => onBuyNow(product, paymentMethod)}
              >
                <Zap size={18} />
                Buy Now
              </button>
              <button
                type="button"
                className="secondary-button"
                onClick={() => onAddToCart(product)}
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
