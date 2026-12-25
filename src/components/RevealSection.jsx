import { motion } from "framer-motion";

const MotionDiv = motion.div;

export default function RevealSection({
  children,
  className = "",
  delay = 0,
  yOffset = 28,
}) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </MotionDiv>
  );
}
