
import { Link } from "react-router";

function FeaturedProductsHeader() {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span className="mb-2 inline-block text-sm font-semibold text-[#6425ff]">
          Handpicked For You
        </span>

        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Featured Products
        </h2>

        <p className="mt-2 text-sm text-gray-500 sm:text-base">
          Explore our carefully selected products and exclusive picks.
        </p>
      </div>

      <Link
        to="/products?featured=true"
        className="w-fit text-sm font-semibold text-[#6425ff] transition-colors hover:text-[#4b16d6]"
      >
        View All Featured Products →
      </Link>
    </div>
  );
}

export default FeaturedProductsHeader;
