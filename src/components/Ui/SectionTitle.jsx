
function SectionHeader({
  eyebrow,
  title,
  description,
  className = "",
  border = true,
}) {
  return (
    <header
      className={`pb-8 ${
        border ? "border-b border-gray-100" : ""
      } ${className}`}
    >
      {eyebrow && (
        <span className="mb-2 inline-block text-sm font-semibold text-[#6425ff]">
          {eyebrow}
        </span>
      )}

      <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
        {title}
      </h1>

      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
          {description}
        </p>
      )}
    </header>
  );
}

export default SectionHeader;
