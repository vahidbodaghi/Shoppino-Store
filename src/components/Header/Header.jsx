import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

import Logo from "./components/Logo";
import SearchBar from "./components/SearchBar";
import HeaderActions from "./components/HeaderActions";
import Navigation from "./components/Navigation";
import MobileMenu from "./components/MobileMenu";
import useFetch from "../../Lib/Hooks/useFetch";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data } = useFetch("settings/general");

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <div className="container mx-auto px-4">
        {/* Main Header */}
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Logo name={data?.name} logo={data?.logo} />

          {/* Search Bar */}
          <SearchBar />

          {/* Header Actions */}
          <HeaderActions />

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={handleToggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition hover:bg-[#a6f7e2]/50 md:hidden"
          >
            {isMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <Navigation />
      </div>

      {/* Mobile Navigation */}
      <MobileMenu isOpen={isMenuOpen} onClose={handleCloseMenu} />
    </header>
  );
}

export default Header;
