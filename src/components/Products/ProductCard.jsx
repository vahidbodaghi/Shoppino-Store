import Pagination from "../Ui/Pagination";
import Card from "../Ui/Card";
import products from "../../Data/products";
import ProductsToolbar from "./ProductsToolbar";
import { useState } from "react";

function ProductCard() {
  const [sortBy, setSortBy] = useState("featured");

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;

      case "price-high":
        return b.price - a.price;

      case "rating":
        return b.rating - a.rating;

      default:
        return 0;
    }
  });

  return (
    <div className="min-w-0 flex-1">
      <ProductsToolbar
        total={products.length}
        page={1}
        limit={8}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <Pagination
        name="products"
        data={sortedProducts}
        itemsPerPage={8}
        renderItem={(product) => (
          <Card
            to={`/product/${product.id}`}
            image={product.image}
            imageAlt={product.name}
            badge={product.badge}
            category={product.category}
            title={product.name}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-900">
                ${product.price.toLocaleString("en-US")}
              </span>

              {product.oldPrice > product.price && (
                <span className="text-sm text-gray-400 line-through">
                  ${product.oldPrice.toLocaleString("en-US")}
                </span>
              )}
            </div>

            <button
              type="button"
              className="mt-3 w-full rounded-xl bg-[#6425ff] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4b16d6]"
            >
              Add to Cart
            </button>
          </Card>
        )}
      />
    </div>
  );
}

export default ProductCard;
