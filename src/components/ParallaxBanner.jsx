import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const MotionImg = motion.img;

export default function ParallaxBanner({
  id,
  backgroundImage,
  backgroundAlt = "",
  overlayClassName = "bg-white/80",
  className = "",
  minHeightClassName = "min-h-screen",
  children,
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  return (
    <section
      id={id}
      ref={containerRef}
      className={`relative w-full overflow-hidden flex items-center ${minHeightClassName} ${className}`}
    >
      {/* Subtle Parallax Background Layer */}
      <MotionImg
        src={backgroundImage}
        alt={backgroundAlt}
        style={{ y }}
        className="pointer-events-none select-none absolute -top-[12%] left-0 w-full h-[124%] object-cover object-center will-change-transform"
        loading="eager"
      />

      {/* Overlay Layer */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${overlayClassName}`}
      />

      {/* Content Layer */}
      <div className="relative z-10 w-full">{children}</div>
    </section>
  );
}
