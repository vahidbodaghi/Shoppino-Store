
import BenefitCard from "./BenefitCard";

function BenefitsList({ benefits = [] }) {
  if (benefits.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {benefits.map((benefit) => (
        <BenefitCard key={benefit.id} benefit={benefit} />
      ))}
    </div>
  );
}

export default BenefitsList;
