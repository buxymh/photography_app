import { motion } from "framer-motion";

const particles = [
  {
    size: 6,
    top: "12%",
    left: "18%",
    duration: 18,
    delay: 0,
  },
  {
    size: 10,
    top: "28%",
    left: "82%",
    duration: 22,
    delay: 2,
  },
  {
    size: 5,
    top: "74%",
    left: "14%",
    duration: 26,
    delay: 1,
  },
  {
    size: 8,
    top: "82%",
    left: "72%",
    duration: 20,
    delay: 4,
  },
  {
    size: 4,
    top: "52%",
    left: "45%",
    duration: 24,
    delay: 3,
  },
  {
    size: 7,
    top: "18%",
    left: "56%",
    duration: 28,
    delay: 5,
  },
];

export default function FloatingParticles() {
  return (
    <div
      className="
        absolute
        inset-0
        pointer-events-none
        overflow-hidden
      "
    >
      {particles.map((particle, index) => (
        <motion.div
          key={index}
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: [0.03, 0.08, 0.03],
            y: [0, -25, 0],
            x: [0, 10, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
          className="
            absolute
            rounded-full
            bg-white
            blur-sm
          "
          style={{
            width: particle.size,
            height: particle.size,
            top: particle.top,
            left: particle.left,
          }}
        />
      ))}
    </div>
  );
}