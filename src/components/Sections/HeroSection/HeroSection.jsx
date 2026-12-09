
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import useFetch from "../../../Lib/Hooks/useFetch";
import HeroSlide from "./components/HeroSlide";

function HeroSection() {
  const { data, loading, error } = useFetch("settings/heroSlides");

  const slides = data
    ? Object.entries(data)
        .map(([firebaseKey, slide]) => ({
          ...slide,
          firebaseKey,
        }))
        .filter((slide) => slide.isActive)
        .sort((a, b) => Number(a.order) - Number(b.order))
    : [];

  if (loading) {
    return (
      <section className="mx-auto">
        <div className="h-100 animate-pulse rounded-xl bg-gray-100" />
      </section>
    );
  }

  if (error || slides.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto">
      <div className="relative">
        <Swiper
          cssMode
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1}
          loop={slides.length > 1}
          speed={700}
          pagination={{
            clickable: true,
          }}
          autoplay={
            slides.length > 1
              ? {
                  delay: 5000,
                  disableOnInteraction: false,
                }
              : false
          }
          className="hero-swiper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.firebaseKey}>
              <HeroSlide slide={slide} />
            </SwiperSlide>
          ))}
        </Swiper>

        {slides.length > 1 && (
          <div className="hero-pagination absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center justify-center gap-2" />
        )}
      </div>
    </section>
  );
}

export default HeroSection;
