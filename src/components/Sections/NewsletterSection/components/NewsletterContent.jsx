
function NewsletterContent({ config }) {
  return (
    <div className="max-w-xl">
      <span className="mb-3 inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-white">
        {config.badge}
      </span>

      <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
        {config.title}
      </h2>

      <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
        {config.description}
      </p>
    </div>
  );
}

export default NewsletterContent;
