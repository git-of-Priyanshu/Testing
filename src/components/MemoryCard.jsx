import { motion } from "framer-motion";
/*import FloatingStars from "./FloatingStars";*/
import OptimizedImage from "./OptimizedImage";
export default function MemoryCard({
  image,
  title,
  caption,
  index,
  total,
}) {
  return (
    <section className="story-section relative flex min-h-screen items-center justify-center overflow-hidden bg-transparent px-6">

      {/* Background */}
      {/* <FloatingStars /> */}

      {/* Aurora */}
      {/*<div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-pink-500/20 blur-[130px]" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/20 blur-[120px]" />
      */}
      {/* Card */}

      <motion.div
        initial={{
          opacity: 0,
          y: 60,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.4,
        }}
        transition={{
          duration: 0.8,
        }}
        className="relative z-20 w-full max-w-sm"
      >
        {/* Photo */}

        <motion.div
          whileHover={{
            scale: 1.02,
          }}
          initial={{
            scale: 0.92,
          }}
          whileInView={{
            scale: 1,
          }}
          transition={{
            duration: 1,
          }}
          className="
          overflow-hidden
          rounded-[30px]
          border
        border-white/10
        bg-white/5
          shadow-xl
          " 
        >
          <OptimizedImage
            src={image}
            alt={title}
            priority={index===0}
            className="aspect-[3/4] w-full rounded-[30px]"
          />
        </motion.div>

        {/* Text */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.25,
            duration: 0.7,
          }}
          viewport={{
            once: true,
          }}
          className="mt-8 text-center"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-pink-300">
            Memory {index + 1}
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            {title}
          </h2>

          <p className="mt-4 text-[15px] leading-7 text-gray-300">
            {caption}
          </p>

          {/* Progress */}

          <div className="mt-8 flex justify-center gap-3">
            {Array.from({ length: total }).map((_, i) => (
              <span
                key={i}
                className={`h-2 w-2 rounded-full ${
                  i === index
                    ? "bg-pink-400"
                    : "bg-white/20"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Hint */}

      <motion.div
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute bottom-10 text-sm text-gray-400"
      >
        Swipe ↑
      </motion.div>
    </section>
  );
}