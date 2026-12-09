import ProductsFilter from "../../components/Products/ProductsFilter";

import SectionHeader from "../../components/Ui/SectionTitle";
import ProductCard from "../../components/Products/ProductCard";


function Products() {
  return (
    <main className="mx-auto min-h-screen max-w-360 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Discover Your Favorites"
        title="All Products"
        description="Explore our collection of quality products and find everything you need in one place."
      />

      <div className="mt-10 flex flex-col gap-8 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-64">
          <ProductsFilter />
        </aside>

        <div className="min-w-0 flex-1">
          <ProductCard />
        </div>
      </div>
    </main>
  );
}

export default Products;
