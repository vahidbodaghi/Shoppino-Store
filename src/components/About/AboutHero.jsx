
import { Link } from "react-router";
import { FiArrowRight } from "react-icons/fi";

function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#f8f6ff]">
      <div className="mx-auto grid max-w-360 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">

        {/* Content */}
        <div>
          <span className="inline-block rounded-full bg-[#6425ff]/10 px-4 py-2 text-sm font-semibold text-[#6425ff]">
            About Shoppino
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
            Shopping Made
            <span className="block text-[#6425ff]">
              Simple & Better
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-600">
            At Shoppino, we believe shopping should be simple,
            enjoyable, and accessible to everyone. Our mission
            is to bring quality products and a better shopping
            experience to your everyday life.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#6425ff] px-6 py-3.5 font-semibold text-white transition hover:bg-[#5018dc]"
          >
            Explore Products
            <FiArrowRight />
          </Link>
        </div>

        {/* Image */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-[#6425ff]/10 blur-2xl" />

          <img
            src="/Shoppino E-Commerce Lifestyle Split Scene (1).png"
            alt="Shoppino online shopping experience"
            className="relative aspect-4/3 w-full rounded-3xl object-cover shadow-xl"
          />
        </div>

      </div>
    </section>
  );
}

export default AboutHero;
