
function HeroImage({ slide }) {
  if (!slide.image) {
    return null;
  }

  return (
    <div className="relative flex w-full items-center justify-center">
      <img
        src={slide.image ? slide.image : "/Lavender Tech Product Showcase.png"}
        alt={slide.imageAlt || slide.title || "Hero banner"}
        className="h-auto w-full max-w-2xl object-contain"
        loading="eager"
      />
    </div>
  );
}

export default HeroImage;
