
import SpecialOffersHeader from "./components/SpecialOffersHeader";
import SpecialOffersList from "./components/SpecialOffersList";
import specialOffers from "../../../Data/specialOffers";

function SpecialOffersSection() {
  const activeOffers = specialOffers
    .filter((offer) => offer.isActive)
    .sort((a, b) => a.order - b.order);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
      <SpecialOffersHeader />
      <SpecialOffersList offers={activeOffers} />
    </section>
  );
}

export default SpecialOffersSection;
