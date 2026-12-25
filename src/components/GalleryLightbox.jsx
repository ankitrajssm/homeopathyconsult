import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { galleryImages } from "../data/clinicData";

const MotionDiv = motion.div;
const MotionImg = motion.img;

export default function GalleryLightbox() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const count = galleryImages.length;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + count) % count
    );
  }, [count]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % count));
  }, [count]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const currentImage =
    selectedIndex !== null ? galleryImages[selectedIndex] : null;

  return (
    <>
      {/* 2x2 Responsive Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {galleryImages.map((image, idx) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            aria-label={`Open ${image.title} in fullscreen viewer`}
            className="group relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-sage-200 bg-sage-100 text-left shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-emerald-950/10 cursor-pointer"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
            />

            {/* Hover Zoom Icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-clinic-emerald shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-100 scale-90">
                <ZoomIn className="h-6 w-6" />
              </span>
            </div>

            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <h3 className="font-heading text-lg font-semibold leading-snug">
                {image.title}
              </h3>
              <p className="mt-1 text-xs text-emerald-100 sm:text-sm">
                {image.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {currentImage && (
          <MotionDiv
            role="dialog"
            aria-modal="true"
            aria-label={currentImage.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-slate-950/92 p-4 backdrop-blur-sm sm:p-8"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 cursor-pointer sm:right-6 sm:top-6"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Previous button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 cursor-pointer sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Next button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 cursor-pointer sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Active Image */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col items-center"
            >
              <div className="relative max-h-[72vh] w-full overflow-hidden rounded-2xl bg-slate-900 shadow-2xl">
                <AnimatePresence mode="wait">
                  <MotionImg
                    key={currentImage.id}
                    src={currentImage.src}
                    alt={currentImage.alt}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="max-h-[72vh] w-full object-contain"
                  />
                </AnimatePresence>
              </div>

              <div className="mt-4 text-center text-white">
                <p className="font-heading text-lg font-semibold">
                  {currentImage.title}
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {currentImage.caption}
                </p>
              </div>

              {/* Indicator Dots */}
              <div className="mt-5 flex items-center gap-2.5">
                {galleryImages.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    aria-label={`View image ${idx + 1}: ${img.title}`}
                    onClick={() => setSelectedIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === selectedIndex
                        ? "w-8 bg-emerald-400"
                        : "w-2.5 bg-white/35 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  );
}
