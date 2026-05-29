import { Search, SlidersHorizontal, X } from "lucide-react";

export default function SearchFilters({
  query,
  setQuery,
  technology,
  setTechnology,
  capacity,
  setCapacity,
  sort,
  setSort,
  technologies,
  capacities,
  onClear,
  resultsCount,
}) {
  return (
    <section
      className="glass-panel rounded-2xl p-4 sm:p-5"
      aria-label="Product search and filters"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            size={20}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            className="control-field w-full pl-12"
            type="search"
            value={query}
            placeholder="Search by purifier name, capacity or technology"
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search products"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:w-[620px]">
          <label className="sr-only" htmlFor="technology-filter">
            Filter by technology
          </label>
          <select
            id="technology-filter"
            className="control-field"
            value={technology}
            onChange={(event) => setTechnology(event.target.value)}
          >
            <option value="All">All Technologies</option>
            {technologies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="capacity-filter">
            Filter by capacity
          </label>
          <select
            id="capacity-filter"
            className="control-field"
            value={capacity}
            onChange={(event) => setCapacity(event.target.value)}
          >
            <option value="All">All Capacity</option>
            {capacities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="sort-filter">
            Sort products
          </label>
          <select
            id="sort-filter"
            className="control-field"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-col justify-between gap-3 text-sm text-slate-600 dark:text-slate-300 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 font-bold">
          <SlidersHorizontal size={17} className="text-cyan-600 dark:text-cyan-300" />
          Showing {resultsCount} products
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 font-extrabold text-cyan-700 transition hover:text-cyan-900 dark:text-cyan-300 dark:hover:text-cyan-100"
          onClick={onClear}
        >
          <X size={16} />
          Clear filters
        </button>
      </div>
    </section>
  );
}
