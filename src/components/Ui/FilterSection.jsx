
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

function FilterSection({ title, children, defaultOpen = true }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <section className="border-b border-gray-100 pb-5 last:border-b-0 last:pb-0">
      {/* Section Header */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between"
        aria-expanded={isOpen}
      >
        <h3 className="text-sm font-semibold text-gray-900">
          {title}
        </h3>

        <FiChevronDown
          size={16}
          className={`text-gray-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Section Content */}
      {isOpen && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </section>
  );
}

export default FilterSection;
