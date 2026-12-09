
function BenefitCard({ benefit }) {
  const Icon = benefit.icon;

  return (
    <article className="flex flex-col items-center rounded-2xl bg-white p-6 text-center transition-shadow hover:shadow-lg">
      <div
        className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl ${benefit.background}`}
      >
        <Icon size={28} className="text-[#6425ff]" />
      </div>

      <h3 className="text-base font-bold text-gray-900 sm:text-lg">
        {benefit.title}
      </h3>

      <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-500">
        {benefit.description}
      </p>
    </article>
  );
}

export default BenefitCard;
