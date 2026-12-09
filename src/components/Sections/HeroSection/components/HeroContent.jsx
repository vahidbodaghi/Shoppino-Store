
import { Link } from "react-router";

function HeroContent({ slide }) {
  return (
    <div className="flex flex-col items-start gap-5">
      {/* Title */}
      <h1 className="max-w-xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
        {slide.title}
      </h1>

      {/* Description */}
      {slide.description && (
        <p className="max-w-lg text-base leading-7 text-gray-600 sm:text-lg">
          {slide.description}
        </p>
      )}

      {/* CTA Button */}
      {slide.buttonText && slide.buttonLink && (
        <Link
          to={slide.buttonLink}
          className="inline-flex items-center gap-2 rounded-xl bg-[#6425ff] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5118df] sm:px-8"
        >
          {slide.buttonText}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

export default HeroContent;
