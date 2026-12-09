
import { NavLink } from "react-router";
import navigationLinks from "../../../Data/navigationLinks";

function MobileMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <nav className="border-t border-gray-100 bg-white py-4 md:hidden">
      <div className="container mx-auto flex flex-col gap-1 px-4">
        {navigationLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              `rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-[#a6f7e2]/40 text-[#6425ff]"
                  : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            {link.title}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default MobileMenu;
