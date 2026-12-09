
import SpecialOfferCard from "./SpecialOfferCard";

function SpecialOffersList({ offers = [] }) {
  if (offers.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-gray-500">
        No special offers available right now.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {offers.map((offer) => (
        <SpecialOfferCard key={offer.id} offer={offer} />
      ))}
    </div>
  );
}

export default SpecialOffersList;
