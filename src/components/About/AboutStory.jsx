
function AboutStory() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-360 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

        {/* Image */}
        <div className="relative">
          <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-3xl bg-[#a6f7e2]/50" />

          <img
            src="/Shoppino E-Commerce Lifestyle Split Scene.png"
            alt="The story behind Shoppino"
            className="relative aspect-4/3 w-full rounded-3xl object-cover"
          />
        </div>

        {/* Content */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-[#6425ff]">
            Our Story
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            More Than Just
            <span className="block text-[#6425ff]">
              An Online Store
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600">
            Shoppino was created with a simple idea: making
            online shopping easier, more enjoyable, and more
            reliable for everyone.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-600">
            We believe that finding the right products should
            be a smooth experience. That is why we focus on
            quality, simplicity, and putting our customers first.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-600">
            Every detail of Shoppino is designed to help you
            discover products you love and shop with confidence.
          </p>
        </div>

      </div>
    </section>
  );
}

export default AboutStory;
