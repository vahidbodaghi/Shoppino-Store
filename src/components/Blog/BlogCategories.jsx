
import { useState } from "react";

const categories = [
  "All Articles",
  "Buying Guides",
  "Product Reviews",
  "Tech News",
  "Tips & Tricks",
  "Lifestyle",
];

function BlogCategories() {
  const [activeCategory, setActiveCategory] = useState("All Articles");

  return (
    <div className="mb-8 flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => setActiveCategory(category)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            activeCategory === category
              ? "bg-[#6425ff] text-white"
              : "bg-gray-100 text-gray-600 hover:bg-[#6425ff]/10 hover:text-[#6425ff]"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default BlogCategories;

