
import { Link } from "react-router";
import { FiShoppingBag } from "react-icons/fi";

function Logo({ name, logo  }) {
  return (
    <Link
      to="/"
      className="flex shrink-0 items-center gap-2"
      aria-label="Shoppino Home"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6425ff] text-white">
        {logo ? (
          <img
            src={logo}
            alt={name || "Shoppino"}
            className="h-full w-full object-contain"
          />
        ) : (
          <FiShoppingBag size={22} />
        )}
      </div>

      <span className="text-xl font-bold tracking-tight text-gray-900">
        {name || "Shoppino"}
      </span>
    </Link>
  );
}

export default Logo;
