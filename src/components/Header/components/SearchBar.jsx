
import { FiSearch } from "react-icons/fi";

function SearchBar() {
  const handleSearch = (event) => {
    event.preventDefault();

    const searchValue = event.target.search.value.trim();

    if (!searchValue) return;

    console.log("Search:", searchValue);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="hidden w-full max-w-xl flex-1 items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-[#6425ff] focus-within:bg-white md:flex"
    >
      <FiSearch className="shrink-0 text-gray-400" size={18} />

      <input
        type="search"
        name="search"
        placeholder="Search products..."
        className="w-full bg-transparent px-3 py-3 text-sm text-gray-700 outline-none placeholder:text-gray-400"
      />

      <button
        type="submit"
        className="shrink-0 rounded-lg bg-[#6425ff] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#5018df]"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
