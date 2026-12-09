
import { Link } from "react-router";
import { FiArrowUpRight } from "react-icons/fi";

function SpecialOfferCard({ offer }) {
  return (
    <article
      className={`relative flex min-h-[300px] w-full items-center overflow-hidden rounded-3xl `}
    >
      {/* Offer Content */}
      <div className="relative z-10 w-1/2 p-5 sm:p-8">
        {offer.discount && (
          <span className="mb-4 inline-flex rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-[#6425ff]">
            {offer.discount}
          </span>
        )}

        <h3 className="text-xl font-bold leading-tight text-gray-900 sm:text-2xl lg:text-3xl">
          {offer.title}
        </h3>

        {offer.subtitle && (
          <p className="mt-2 text-sm font-semibold text-gray-700">
            {offer.subtitle}
          </p>
        )}

        <p className="mt-3 text-xs leading-relaxed text-gray-600 sm:text-sm">
          {offer.description}
        </p>

        <Link
          to={offer.buttonPath}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#6425ff] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#4b16d6] sm:text-sm"
        >
          {offer.buttonText}
          <FiArrowUpRight size={16} />
        </Link>
      </div>

      {/* Offer Image */}
      <div className="absolute right-0 top-0 h-full w-1/2">
        <img
          src={offer.image}
          alt={offer.imageAlt || offer.title}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>
    </article>
  );
}

export default SpecialOfferCard;
