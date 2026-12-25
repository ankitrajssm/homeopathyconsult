import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../data/clinicData";

const MotionDiv = motion.div;

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 70 : -70,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -70 : 70,
    opacity: 0,
  }),
};

export default function TestimonialCarousel() {
  const [[currentIndex, direction], setSlide] = useState([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  const count = testimonials.length;

  const paginate = (step) => {
    setSlide(([prev]) => [(prev + step + count) % count, step]);
  };

  const goToIndex = (nextIndex) => {
    setSlide(([prev]) => [nextIndex, nextIndex >= prev ? 1 : -1]);
  };

  useEffect(() => {
    if (isPaused || count <= 1) return undefined;
    const interval = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % count, 1]);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, count]);

  const active = testimonials[currentIndex];

  return (
    <div
      className="relative mx-auto max-w-4xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="relative overflow-hidden rounded-3xl border border-sage-200 bg-white px-6 py-10 shadow-xl shadow-emerald-950/5 sm:px-14 sm:py-14">
        {/* Decorative background quote mark */}
        <Quote
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-6 h-16 w-16 text-sage-100 sm:h-24 sm:w-24"
        />

        <div className="relative min-h-[250px] flex items-center justify-center sm:min-h-[220px]">
          <AnimatePresence mode="wait" custom={direction}>
            <MotionDiv
              key={active.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-col items-center text-center"
            >
              <div className="relative mb-5 h-20 w-20 overflow-hidden rounded-full border-4 border-sage-100 bg-sage-50 shadow-md ring-2 ring-clinic-gold/30">
                <img
                  src={active.avatar}
                  alt={active.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <blockquote className="max-w-2xl font-heading text-lg leading-relaxed text-slate-700 italic sm:text-xl">
                &ldquo;{active.quote}&rdquo;
              </blockquote>

              <div className="mt-6">
                <p className="font-heading text-base font-bold text-clinic-emerald">
                  {active.name}
                </p>
                <p className="mt-0.5 text-sm font-medium text-slate-500">
                  {active.designation}
                </p>
              </div>
            </MotionDiv>
          </AnimatePresence>
        </div>

        {/* Previous / Next Controls */}
        <button
          type="button"
          onClick={() => paginate(-1)}
          aria-label="Previous testimonial"
          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-sage-200 bg-white/95 text-clinic-emerald shadow-sm transition-all hover:bg-clinic-emerald hover:text-white cursor-pointer sm:left-4 sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => paginate(1)}
          aria-label="Next testimonial"
          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-sage-200 bg-white/95 text-clinic-emerald shadow-sm transition-all hover:bg-clinic-emerald hover:text-white cursor-pointer sm:right-4 sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div
        className="mt-6 flex items-center justify-center gap-2.5"
        role="tablist"
        aria-label="Testimonial slides"
      >
        {testimonials.map((item, idx) => {
          const selected = idx === currentIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-label={`View testimonial ${idx + 1}`}
              onClick={() => goToIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                selected
                  ? "w-8 bg-clinic-emerald"
                  : "w-2.5 bg-sage-300 hover:bg-clinic-teal"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
