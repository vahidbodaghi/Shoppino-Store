
import {
  FiAward,
  FiHeart,
  FiShield,
  FiTruck,
} from "react-icons/fi";

const values = [
  {
    id: 1,
    title: "Quality First",
    description:
      "We focus on offering products that meet our quality standards.",
    icon: FiAward,
  },
  {
    id: 2,
    title: "Customer First",
    description:
      "Your satisfaction is at the heart of everything we do.",
    icon: FiHeart,
  },
  {
    id: 3,
    title: "Secure Shopping",
    description:
      "We aim to provide a safe and reliable shopping experience.",
    icon: FiShield,
  },
  {
    id: 4,
    title: "Fast Delivery",
    description:
      "We work to make receiving your orders simple and convenient.",
    icon: FiTruck,
  },
];

function AboutValues() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#6425ff]">
            What We Believe
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            Our Core Values
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600">
            Everything we do at Shoppino is guided by our
            commitment to quality, trust, and a better
            shopping experience.
          </p>
        </div>

        {/* Values Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.id}
                className="group rounded-2xl border border-gray-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#6425ff]/20 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6425ff]/10 text-[#6425ff] transition group-hover:bg-[#6425ff] group-hover:text-white">
                  <Icon size={26} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-gray-900">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {value.description}
                </p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default AboutValues;
