
import { Link } from "react-router";
import { FiShoppingBag } from "react-icons/fi";

function FooterLogo() {
  return (
    <div className="flex flex-col items-start gap-4">
      {/* Logo */}
      <Link
        to="/"
        className="flex items-center gap-2"
        aria-label="Shoppino Home"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#6425ff]">
          <FiShoppingBag size={24} />
        </div>

        <span className="text-2xl font-bold tracking-tight text-white">
          Shoppino
        </span>
      </Link>

      {/* Description */}
      <p className="max-w-xs text-sm leading-6 text-white/75">
        Discover your favorite products and enjoy a seamless shopping
        experience with Shoppino.
      </p>
    </div>
  );
}

export default FooterLogo;
