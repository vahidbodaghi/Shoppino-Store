
import SectionHeader from "../../Ui/SectionTitle";

import CategoryList from "./components/CategoryList";

function CategorySection() {
  const categoriesData = [
    {
      id: "electronics",
      name: "Electronics",
      slug: "electronics",
      image: "https://cdn.scenesku.com/resources/electronics.webp?w=1000",
      isActive: true,
      order: 1,
    },
    {
      id: "smartphones",
      name: "Smartphones",
      slug: "smartphones",
      image: "https://cdn.scenesku.com/resources/smartphones.webp?w=1000",
      isActive: true,
      order: 2,
    },
    {
      id: "laptops",
      name: "Laptops",
      slug: "laptops",
      image: "https://cdn.scenesku.com/resources/computers-and-audio.webp?w=1000",
      isActive: true,
      order: 3,
    },
    {
      id: "headphones",
      name: "Headphones",
      slug: "headphones",
      image: "https://cdn.scenesku.com/resources/cameras.webp?w=1000",
      isActive: true,
      order: 4,
    },
    {
      id: "smart-watches",
      name: "Smart Watches",
      slug: "smart-watches",
      image: "https://cdn.scenesku.com/resources/gaming.webp?w=1000",
      isActive: true,
      order: 5,
    },
    {
      id: "accessories",
      name: "Accessories",
      slug: "accessories",
      image: "https://cdn.scenesku.com/resources/smart-home.webp?w=1000",
      isActive: true,
      order: 6,
    },
  ];

  const categories = categoriesData
    .filter((category) => category.isActive)
    .sort((a, b) => a.order - b.order);

  return (
    <section className="mx-auto container mt-5 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Shop by Category"
        title="Browse Our Categories"
        description="Find the perfect products for your needs in our wide range of categories."
      />
      <CategoryList categories={categories} />
    </section>
  );
}

export default CategorySection;
