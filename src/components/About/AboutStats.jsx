
import {
  FiShoppingBag,
  FiGrid,
  FiUsers,
  FiHeart,
} from "react-icons/fi";

const stats = [
  {
    id: 1,
    value: "500+",
    label: "Products",
    description: "Quality products to explore",
    icon: FiShoppingBag,
  },
  {
    id: 2,
    value: "20+",
    label: "Categories",
    description: "Something for everyone",
    icon: FiGrid,
  },
  {
    id: 3,
    value: "1K+",
    label: "Happy Customers",
    description: "Customers who trust us",
    icon: FiUsers,
  },
  {
    id: 4,
    value: "24/7",
    label: "Customer Support",
    description: "We're here to help",
    icon: FiHeart,
  },
];

function AboutStats() {
  return (
    <section className="bg-[#6425ff] py-16">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.id}
                className="rounded-2xl bg-white/10 p-6 text-center transition hover:bg-white/15"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 text-3xl font-bold text-white">
                  {stat.value}
                </h3>

                <p className="mt-2 font-semibold text-white">
                  {stat.label}
                </p>

                <p className="mt-2 text-sm leading-6 text-white/70">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default AboutStats;
