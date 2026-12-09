
import BenefitsHeader from "./components/BenefitsHeader";
import BenefitsList from "./components/BenefitsList";
import benefits from "../../../data/benefits";

function BenefitsSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
      <BenefitsHeader />
      <BenefitsList benefits={benefits} />
    </section>
  );
}

export default BenefitsSection;
