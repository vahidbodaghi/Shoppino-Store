
function ProductsToolbar({
  total = 0,
  page = 1,
  limit = 12,
  sortBy = "featured",
  onSortChange,
}) {
  const start = total === 0 ? 0 : (page - 1) * limit + 1;

  const end = Math.min(page * limit, total);

  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-gray-500">
        Showing{" "}
        <span className="font-semibold text-gray-900">
          {start}–{end}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-gray-900">
          {total}
        </span>{" "}
        products
      </p>

      <div className="flex items-center gap-3">
        <label
          htmlFor="products-sort"
          className="whitespace-nowrap text-sm text-gray-500"
        >
          Sort by:
        </label>

        <select
          id="products-sort"
          value={sortBy}
          onChange={(event) => onSortChange?.(event.target.value)}
          className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-[#6425ff]"
        >
          <option value="featured">Featured</option>
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
}

export default ProductsToolbar;
