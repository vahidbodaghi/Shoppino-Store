
import { useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

function BlogPagination() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = 4;

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);
  };

  return (
    <nav
      aria-label="Blog pagination"
      className="mt-12 flex items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition-colors hover:border-[#6425ff] hover:text-[#6425ff] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <FiChevronLeft size={18} />
      </button>

      {Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;

        return (
          <button
            key={page}
            type="button"
            onClick={() => handlePageChange(page)}
            aria-current={currentPage === page ? "page" : undefined}
            className={`h-10 w-10 rounded-xl text-sm font-semibold transition-colors ${
              currentPage === page
                ? "bg-[#6425ff] text-white"
                : "border border-gray-200 text-gray-600 hover:border-[#6425ff] hover:text-[#6425ff]"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition-colors hover:border-[#6425ff] hover:text-[#6425ff] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <FiChevronRight size={18} />
      </button>
    </nav>
  );
}

export default BlogPagination;
