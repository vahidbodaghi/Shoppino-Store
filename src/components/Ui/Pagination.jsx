
import { useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

function Pagination({
  data = [],
  itemsPerPage = 8,
  renderItem,
  name = "items",
}) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentItems = data.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const startItem = totalItems === 0 ? 0 : startIndex + 1;
  const endItem = Math.min(
    startIndex + itemsPerPage,
    totalItems
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);

    window.scrollTo({
      top: 100,
      behavior: "smooth",
    });
  };

  return (
    <div>
      {renderItem && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {currentItems.map((item) => renderItem(item))}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label={`${name} pagination`}
          className="mt-10 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 disabled:opacity-40"
          >
            <FiChevronLeft />
          </button>

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => handlePageChange(page)}
              className={`h-10 min-w-10 rounded-xl border text-sm ${
                currentPage === page
                  ? "border-[#6425ff] bg-[#6425ff] text-white"
                  : "border-gray-200 text-gray-600"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 disabled:opacity-40"
          >
            <FiChevronRight />
          </button>
        </nav>
      )}

      <p className="mt-4 text-center text-sm text-gray-500">
        Showing {startItem}–{endItem} of {totalItems} {name}
      </p>
    </div>
  );
}

export default Pagination;
