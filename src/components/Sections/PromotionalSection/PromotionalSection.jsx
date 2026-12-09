import PromoBannerList from "./components/PromoBannerList";
import promoBanners from "../../../Data/PromoBanner";

function PromotionalSection() {
  return (
    <section className="mx-auto   px-4 py-12 sm:px-6 lg:px-8 bg-blue-200 from-20%">
      <PromoBannerList banners={promoBanners} />
    </section>
  );
}

export default PromotionalSection;