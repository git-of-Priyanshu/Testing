import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
/*import FloatingStars from "./FloatingStars";*/
export default function LoveLetter() {
  return (
    <section

    
      id="letter"
      className="story-section relative flex items-center justify-center overflow-hidden bg-transparent px-6"
    >

        {/* <FloatingStars /> */}
        <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-pink-500/15 blur-[120px]" />

    <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/15 blur-[140px]" />
      {/* Background glow */}
      {/*<div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-pink-500/20 blur-[130px]" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/20 blur-[120px]" />
      */}
      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="absolute top-24 h-[1px] w-28 origin-left bg-gradient-to-r from-pink-500 to-transparent"
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
        viewport={{ once: true }}
        className="relative z-10 w-full max-w-md rounded-[32px] border border-white/10 bg-white/10 p-8 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,.45)]"
      >
        {/* Heart */}
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="mb-6 flex justify-center"
        >
          <FaHeart className="text-4xl text-pink-400" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-4 text-center text-xs uppercase tracking-[0.35em] text-pink-300"
        >
          A Letter For You
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-8 text-center text-3xl font-semibold"
        >
          Dear Love ❤️
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{
            delay: 0.5,
            duration: 1,
          }}
          viewport={{ once: true }}
          className="space-y-5 text-center text-[16px] leading-8 text-gray-200"
        >
          <p>
            If someone had asked me what happiness looked like,
            I wouldn't have known the answer.
          </p>

          <p>
            Then you came into my life...
            and suddenly every little moment became special.
          </p>

          <p>
            Thank you for being my peace,
            my biggest smile,
            and my favorite person.
          </p>

          <p className="font-medium text-pink-300">
            Happy Girlfriend Day ❤️
          </p>
        </motion.div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{
            delay: 0.8,
          }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-gray-400">
            With all my love,
          </p>

          <p className="mt-2 text-lg font-semibold text-white">
            — Cuutaaaaa 😎
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute bottom-8 text-sm text-gray-400"
      >
        Continue ↓
      </motion.div>
    </section>
  );
}