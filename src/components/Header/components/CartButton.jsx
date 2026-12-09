
import { Link } from "react-router";
import { FiShoppingCart } from "react-icons/fi";

function CartButton() {
  return (
    <Link
      to="/cart"
      aria-label="Shopping cart"
      className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#ffe5a5]/50 text-gray-800 transition hover:bg-[#ffe5a5]"
    >
      <FiShoppingCart size={21} />

      {/* Cart Items Count */}
      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#6425ff] px-1 text-xs font-semibold text-white">
        0
      </span>
    </Link>
  );
}

export default CartButton;
