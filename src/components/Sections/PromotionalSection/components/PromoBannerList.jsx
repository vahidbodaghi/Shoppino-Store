
import PromoBanner from "./PromoBanner";

function PromoBannerList({ banners = [] }) {
  if (banners.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {banners.map((banner) => (
        <PromoBanner key={banner.id} banner={banner} />
      ))}
    </div>
  );
}

export default PromoBannerList;

