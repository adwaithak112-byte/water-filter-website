import { useEffect, useMemo, useState } from "react";
import { BadgeCheck, Headphones, ShieldCheck, Truck } from "lucide-react";
import FeaturedProducts from "./components/FeaturedProducts.jsx";
import Navbar from "./components/Navbar.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import ProductModal from "./components/ProductModal.jsx";
import SearchFilters from "./components/SearchFilters.jsx";
import { getUniqueValues, products } from "./data/products.js";

const PAYMENT_METHOD_LABELS = {
  cod: "Cash on Delivery (COD)",
  online: "Online Payment (UPI, Credit/Debit Card)",
};

function getInitialDarkMode() {
  const savedTheme = window.localStorage.getItem("g2-aqua-theme");
  if (savedTheme) return savedTheme === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function SeoJsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "G2 Aqua Water Treatment Products",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: product.image,
        brand: {
          "@type": "Brand",
          name: "G2 Aqua Water Treatment",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: product.priceValue,
          availability: "https://schema.org/InStock",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviews,
        },
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [technology, setTechnology] = useState("All");
  const [capacity, setCapacity] = useState("All");
  const [sort, setSort] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);

  const technologies = useMemo(() => getUniqueValues("technology"), []);
  const capacities = useMemo(() => getUniqueValues("capacity"), []);
  const featuredProducts = useMemo(
    () => products.filter((product) => product.featured).slice(0, 4),
    [],
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    window.localStorage.setItem("g2-aqua-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const filteredProducts = useMemo(() => {
    const search = query.trim().toLowerCase();

    const matches = products.filter((product) => {
      const searchableText = [
        product.name,
        product.capacity,
        product.technology,
        product.description,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !search || searchableText.includes(search);
      const matchesTechnology =
        technology === "All" || product.technology === technology;
      const matchesCapacity = capacity === "All" || product.capacity === capacity;

      return matchesSearch && matchesTechnology && matchesCapacity;
    });

    return [...matches].sort((first, second) => {
      if (sort === "price-low") return first.priceValue - second.priceValue;
      if (sort === "price-high") return second.priceValue - first.priceValue;
      if (sort === "rating") return second.rating - first.rating;
      return Number(second.featured) - Number(first.featured) || second.rating - first.rating;
    });
  }, [capacity, query, sort, technology]);

  const clearFilters = () => {
    setQuery("");
    setTechnology("All");
    setCapacity("All");
    setSort("featured");
  };

  const addToCart = (product) => {
    setCartCount((count) => count + 1);
    setNotice(`${product.name} added to cart`);
  };

  const buyNow = (product, paymentMethod) => {
    setSelectedProduct(product);
    const paymentLabel = PAYMENT_METHOD_LABELS[paymentMethod];
    setNotice(
      paymentLabel
        ? `${product.name} checkout set to ${paymentLabel}`
        : `${product.name} is ready for checkout`,
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 transition-colors dark:bg-slate-950 dark:text-white">
      <SeoJsonLd />
      <Navbar
        cartCount={cartCount}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((current) => !current)}
      />

      <main>
        <section className="container-shell py-8 sm:py-12" aria-labelledby="shop-title">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-stretch">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <p className="text-sm font-black uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                Premium purifier store
              </p>
              <h1
                id="shop-title"
                className="mt-3 max-w-4xl text-4xl font-black leading-tight text-slate-950 dark:text-white sm:text-5xl"
              >
                Shop RO, UV, UF, copper and alkaline water purifiers.
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
                Compare capacity, technology, ratings and pricing in a fast,
                mobile-friendly ecommerce catalogue for G2 Aqua Water Treatment.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-cyan-50 p-4 dark:bg-cyan-950/40">
                  <p className="text-2xl font-black text-cyan-700 dark:text-cyan-300">
                    10+
                  </p>
                  <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                    Purifier models
                  </p>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-4 dark:bg-emerald-950/35">
                  <p className="text-2xl font-black text-emerald-700 dark:text-emerald-300">
                    4.4
                  </p>
                  <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                    Average rating
                  </p>
                </div>
                <div className="rounded-2xl bg-amber-50 p-4 dark:bg-amber-950/30">
                  <p className="text-2xl font-black text-amber-700 dark:text-amber-300">
                    6L-18L
                  </p>
                  <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                    Storage range
                  </p>
                </div>
              </div>
            </div>

            <aside
              id="support"
              className="glass-panel grid content-between rounded-3xl p-6"
              aria-label="Store support highlights"
            >
              <div>
                <p className="text-sm font-black uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                  Store support
                </p>
                <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
                  G2 Aqua Water Treatment
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Product guidance, installation support, service requests and
                  replacement assistance.
                </p>
              </div>

              <div className="mt-6 grid gap-3">
                {[
                  { icon: ShieldCheck, label: "Verified purifier support" },
                  { icon: Truck, label: "Local delivery and service help" },
                  { icon: BadgeCheck, label: "Multi-stage purification choices" },
                  { icon: Headphones, label: "Call or WhatsApp assistance" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300">
                      <item.icon size={19} />
                    </span>
                    <span className="text-sm font-extrabold text-slate-700 dark:text-slate-200">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <FeaturedProducts products={featuredProducts} onView={setSelectedProduct} />

        <section id="products" className="container-shell pb-16 sm:pb-20">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                Product catalogue
              </p>
              <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">
                Water purifier products
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              Search and filter by purifier technology, tank capacity, pricing and
              customer ratings.
            </p>
          </div>

          <SearchFilters
            query={query}
            setQuery={setQuery}
            technology={technology}
            setTechnology={setTechnology}
            capacity={capacity}
            setCapacity={setCapacity}
            sort={sort}
            setSort={setSort}
            technologies={technologies}
            capacities={capacities}
            onClear={clearFilters}
            resultsCount={filteredProducts.length}
          />

          <div className="mt-7">
            <ProductGrid
              products={filteredProducts}
              isLoading={isLoading}
              onAddToCart={addToCart}
              onBuyNow={buyNow}
              onView={setSelectedProduct}
            />
          </div>
        </section>
      </main>

      {notice && (
        <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border border-cyan-200 bg-white px-5 py-4 text-sm font-extrabold text-slate-900 shadow-2xl dark:border-cyan-800 dark:bg-slate-900 dark:text-white">
          {notice}
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
        onBuyNow={buyNow}
      />
    </div>
  );
}
