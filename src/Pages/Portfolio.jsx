import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import PlanEventBanner from "../components/PlanEventBanner";
import { PORTFOLIO_CONTENT } from "../data/siteContent";

const galleryModules = import.meta.glob(
  "../assets/gallery/*.{png,jpg,jpeg,webp}",
  { eager: true, import: "default" }
);

const GALLERY_IMAGES = Object.entries(galleryModules)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([, src], index) => ({
    id: index + 1,
    src,
    alt: `Luxe Affairs event gallery photo ${index + 1}`,
  }));

const Portfolio = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  return (
    <div className="w-full overflow-x-hidden bg-white">
      <PageHeader
        eyebrow="Gallery"
        title="Event"
        highlight="Gallery."
        description={PORTFOLIO_CONTENT.lead}
      />

      {/* Photo-only Gallery Grid (2 columns on mobile, 3 on desktop) */}
      <section className="bg-[#FBF8F2] py-12 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-14">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:gap-6">
            {GALLERY_IMAGES.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View gallery photo ${photo.id}`}
                className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border border-[#E5D7BC] bg-white shadow-[0_8px_22px_rgba(8,19,36,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C89535] hover:shadow-[0_16px_34px_rgba(8,19,36,0.14)] sm:rounded-2xl"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal (Photo Only) */}
      {activeIndex !== null && GALLERY_IMAGES[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo preview"
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050C18]/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[88dvh] max-w-5xl overflow-hidden rounded-2xl border border-[#D4A441]/50 bg-[#081324] shadow-2xl"
          >
            <img
              src={GALLERY_IMAGES[activeIndex].src}
              alt={GALLERY_IMAGES[activeIndex].alt}
              className="max-h-[85dvh] w-auto object-contain"
            />

            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo"
              className="absolute top-3 right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4A441]/50 bg-[#081324]/85 text-white transition-colors hover:bg-[#D4A441] hover:text-[#081324]"
            >
              ✕
            </button>

            {GALLERY_IMAGES.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + GALLERY_IMAGES.length) %
                        GALLERY_IMAGES.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D4A441]/50 bg-[#081324]/85 text-white transition-colors hover:bg-[#D4A441] hover:text-[#081324]"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % GALLERY_IMAGES.length)
                  }
                  aria-label="Next photo"
                  className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D4A441]/50 bg-[#081324]/85 text-white transition-colors hover:bg-[#D4A441] hover:text-[#081324]"
                >
                  ›
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <PlanEventBanner />
    </div>
  );
};

export default Portfolio;
