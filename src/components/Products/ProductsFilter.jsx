
import { useState } from "react";

import FilterSidebar from "../Ui/FilterSidebar";
import FilterSection from "../Ui/FilterSection";

import products from "../../Data/products";

function ProductsFilter({ onFilterChange }) {
  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("");

  // Apply all filters
  const applyFilters = ({
    categories,
    minPrice,
    maxPrice,
    minRating,
  }) => {
    const filteredProducts = products.filter((product) => {
      const matchesCategory =
        categories.length === 0 ||
        categories.includes(product.category);

      const matchesMinPrice =
        minPrice === "" ||
        product.price >= Number(minPrice);

      const matchesMaxPrice =
        maxPrice === "" ||
        product.price <= Number(maxPrice);

      const matchesRating =
        minRating === "" ||
        product.rating >= Number(minRating);

      return (
        matchesCategory &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesRating
      );
    });

    onFilterChange?.(filteredProducts);
  };

  // Category filter
  const handleCategoryChange = (category) => {
    const updatedCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((item) => item !== category)
      : [...selectedCategories, category];

    setSelectedCategories(updatedCategories);

    applyFilters({
      categories: updatedCategories,
      minPrice,
      maxPrice,
      minRating,
    });
  };

  // Price filter
  const handlePriceChange = (type, value) => {
    const updatedMinPrice = type === "min" ? value : minPrice;
    const updatedMaxPrice = type === "max" ? value : maxPrice;

    setMinPrice(updatedMinPrice);
    setMaxPrice(updatedMaxPrice);

    applyFilters({
      categories: selectedCategories,
      minPrice: updatedMinPrice,
      maxPrice: updatedMaxPrice,
      minRating,
    });
  };

  // Rating filter
  const handleRatingChange = (rating) => {
    setMinRating(rating);

    applyFilters({
      categories: selectedCategories,
      minPrice,
      maxPrice,
      minRating: rating,
    });
  };

  // Clear all filters
  const clearFilters = () => {
    setSelectedCategories([]);
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");

    onFilterChange?.(products);
  };

  return (
    <FilterSidebar
      title="Filters"
      onClear={clearFilters}
    >
      {/* Categories */}
      <FilterSection title="Categories">
        <div className="space-y-3">
          {categories.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
                className="h-4 w-4 rounded border-gray-300 accent-[#6425ff]"
              />

              <span>{category}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-2 block text-xs text-gray-500">
              Min Price
            </label>

            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(event) =>
                handlePriceChange("min", event.target.value)
              }
              placeholder="$0"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#6425ff]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs text-gray-500">
              Max Price
            </label>

            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) =>
                handlePriceChange("max", event.target.value)
              }
              placeholder="$1000"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#6425ff]"
            />
          </div>
        </div>
      </FilterSection>

      {/* Rating */}
      <FilterSection title="Rating">
        <div className="space-y-3">
          {[4, 3, 2, 1].map((rating) => (
            <label
              key={rating}
              className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
            >
              <input
                type="radio"
                name="rating"
                checked={minRating === String(rating)}
                onChange={() => handleRatingChange(String(rating))}
                className="h-4 w-4 accent-[#6425ff]"
              />

              <span>{rating}+ Stars</span>
            </label>
          ))}
        </div>
      </FilterSection>
    </FilterSidebar>
  );
}

export default ProductsFilter;
