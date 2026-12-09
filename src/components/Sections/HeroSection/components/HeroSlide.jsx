
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

function HeroSlide({ slide }) {
  return (
    <section className="relative overflow-hidden  bg-gradient-to-br from-[#f3efff] via-[#f8faff] to-[#eaf7ff] px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Slide Content */}
        <div className="order-2 lg:order-1">
          <HeroContent slide={slide} />
        </div>

        {/* Slide Image */}
        <div className="order-1 lg:order-2">
          <HeroImage slide={slide} />
        </div>
      </div>
    </section>
  );
}

export default HeroSlide;
