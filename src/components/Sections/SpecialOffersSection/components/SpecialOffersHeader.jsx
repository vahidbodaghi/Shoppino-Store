
import { Link } from "react-router";

function SpecialOffersHeader() {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span className="mb-2 inline-block text-sm font-semibold text-[#6425ff]">
          Don't Miss Out
        </span>

        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Special Offers
        </h2>

        <p className="mt-2 text-sm text-gray-500 sm:text-base">
          Discover exclusive deals and limited-time discounts.
        </p>
      </div>

      <Link
        to="/products?offers=true"
        className="w-fit text-sm font-semibold text-[#6425ff] transition-colors hover:text-[#4b16d6]"
      >
        View All Offers →
      </Link>
    </div>
  );
}

export default SpecialOffersHeader;
