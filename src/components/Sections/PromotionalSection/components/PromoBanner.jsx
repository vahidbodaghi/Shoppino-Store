import { Link } from "react-router";
import { FiArrowUpRight } from "react-icons/fi";

function PromoBanner({ banner }) {
  return (
    <article
      className={`relative flex min-h-50 w-full items-center overflow-hidden rounded-3xl `}
    >
      {/* Banner Content */}
      <div className="relative z-10 w-1/2 p-5 sm:p-8">
        {banner.badge && (
          <span className="mb-4 inline-flex rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[#6425ff]">
            {banner.badge}
          </span>
        )}

        <h3 className="text-xl font-bold leading-tight text-gray-900 sm:text-2xl lg:text-3xl">
          {banner.title}
        </h3>

        <p className="mt-3 text-xs leading-relaxed text-gray-600 sm:text-sm">
          {banner.description}
        </p>

        <Link
          to={banner.buttonPath}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#6425ff] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#4b16d6] sm:text-sm"
        >
          {banner.buttonText}
          <FiArrowUpRight size={16} />
        </Link>
      </div>

      {/* Banner Image */}
      <div className="absolute right-0 top-0 h-full w-1/2">
        <img
          src={banner.image}
          alt={banner.imageAlt || banner.title}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>
    </article>
  );
}

export default PromoBanner;
