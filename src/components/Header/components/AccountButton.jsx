
import { Link } from "react-router";
import { FiUser } from "react-icons/fi";

function AccountButton() {
  return (
    <Link
      to="/login"
      className="hidden items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-[#a6f7e2]/30 hover:text-[#6425ff] sm:flex"
    >
      <FiUser size={18} />

      <span>Account</span>
    </Link>
  );
}

export default AccountButton;
