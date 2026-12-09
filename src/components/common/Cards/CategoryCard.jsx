
import { Link } from "react-router";

function CategoryCard({ category }) {
  return (
    <Link
      to={`/products/category/${category.slug}`}
      className="flex flex-col items-center gap-8  rounded-2xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#6425ff]/30 hover:shadow-lg"
    >
      {/* Category Image */}
      <div className="flex h-full w-full items-center justify-center overflow-hidden  transition duration-300 ">
        <img
          src={category.image}
          alt={category.name}
          className="h-full w-full object-contain rounded-2xl"
          loading="lazy"
        />
      </div>

      {/* Category Name */}
      <h3 className="text-center text-sm font-semibold text-gray-800 transition group-hover:text-[#6425ff] sm:text-base pb-4">
        {category.name}
      </h3>
    </Link>
  );
}

export default CategoryCard;
