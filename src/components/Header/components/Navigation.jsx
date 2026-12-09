
import { NavLink } from "react-router";
import navigationLinks from "../../../data/navigationLinks";

function Navigation() {
  return (
    <nav className="hidden border-t border-gray-100 md:block">
      <div className="container mx-auto flex items-center gap-8 px-4 py-4">
        {navigationLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              `text-sm font-medium transition ${
                isActive
                  ? "text-[#6425ff]"
                  : "text-gray-600 hover:text-[#6425ff]"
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

export default Navigation;
