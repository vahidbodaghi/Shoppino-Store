
import { Link } from "react-router";

function Card({
  to,
  image,
  imageAlt = "",
  badge,
  category,
  title,
  description,
  children,
  footer,
  className = "",
  imageClassName = "",
}) {
  const content = (
    <>
      {image && (
        <div className="relative aspect-square overflow-hidden bg-gray-50 p-5">
          {badge && (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-[#6425ff] px-3 py-1 text-xs font-semibold text-white">
              {badge}
            </span>
          )}

          <img
            src={image}
            alt={imageAlt || title || ""}
            loading="lazy"
            className={`h-full w-full object-contain transition duration-500 group-hover:scale-105 ${imageClassName}`}
          />
        </div>
      )}

      <div className="p-4">
        {category && (
          <p className="mb-2 text-xs font-medium text-gray-400">
            {category}
          </p>
        )}

        {title && (
          <h3 className="line-clamp-2 text-base font-semibold text-gray-800">
            {title}
          </h3>
        )}

        {description && (
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500">
            {description}
          </p>
        )}

        {children && <div className="mt-3">{children}</div>}

        {footer && <div className="mt-4">{footer}</div>}
      </div>
    </>
  );

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl ${className}`}
    >
      {to ? (
        <Link to={to} className="block">
          {content}
        </Link>
      ) : (
        content
      )}
    </article>
  );
}

export default Card;
