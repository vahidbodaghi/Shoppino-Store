import BenefitsSection from "../../components/Sections/BenefitsSection/BenefitsSection";
import CategorySection from "../../components/Sections/CategorySection/CategorySection";
import FeaturedProductsSection from "../../components/Sections/FeaturedProductsSection/FeaturedProductsSection";
import HeroSection from "../../components/Sections/HeroSection/HeroSection";
import NewsletterSection from "../../components/Sections/NewsletterSection/NewsletterSection";
import PromotionalSection from "../../components/Sections/PromotionalSection/PromotionalSection";
import SpecialOffersSection from "../../components/Sections/SpecialOffersSection/SpecialOffersSection";
import ProductCard from "../../components/Products/ProductCard";
import SectionHeader from "../../components/Ui/SectionTitle";

function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <div className="container mx-auto mt-5 px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Products"
          title="Discover Our Top Picks"
          description="Explore our handpicked selection of the best products for you."
        />
        <ProductCard limit={8} />
      </div>
      <PromotionalSection />
      <FeaturedProductsSection />
      <SpecialOffersSection />
      <BenefitsSection />
      <NewsletterSection />
    </>
  );
}

export default HomePage;
