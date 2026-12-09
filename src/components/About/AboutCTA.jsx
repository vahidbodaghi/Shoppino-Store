
import { Link } from "react-router";
import { FiArrowRight, FiShoppingBag } from "react-icons/fi";

function AboutCTA() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-360 overflow-hidden rounded-3xl bg-[#6425ff] px-6 py-14 sm:px-12 lg:px-16">

        {/* Decorative Shapes */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-white/10" />

        <div className="relative flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">

          {/* Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white">
              <FiShoppingBag />
              Start Shopping
            </div>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Ready to Discover
              <span className="block text-[#a6f7e2]">
                Something Amazing?
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-white/80">
              Explore our collection and find products
              that make your everyday life better.
            </p>
          </div>

          {/* Button */}
          <Link
            to="/products"
            className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 font-semibold text-[#6425ff] transition hover:-translate-y-1 hover:bg-[#a6f7e2]"
          >
            Explore Products
            <FiArrowRight />
          </Link>

        </div>
      </div>
    </section>
  );
}

export default AboutCTA;
