
import { FiSliders } from "react-icons/fi";

function FilterSidebar({ title = "Filters", onClear, children }) {
  return (
    <aside className="h-fit w-full rounded-2xl border border-gray-200 bg-white p-5">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FiSliders className="text-[#6425ff]" size={18} />

          <h2 className="text-lg font-semibold text-gray-900">
            {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="text-sm font-medium text-[#6425ff] transition hover:text-[#4d16d9]"
        >
          Clear All
        </button>
      </div>

      {/* Filter Sections */}
      <div className="space-y-6">
        {children}
      </div>
    </aside>
  );
}

export default FilterSidebar;
