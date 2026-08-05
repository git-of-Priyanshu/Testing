import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
/*import FloatingStars from "./FloatingStars";*/

export default function Hero() {

  const next = () => {
    document
      .getElementById("letter")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-transparent px-6">

      {/* <FloatingStars /> */}

      {/* Aurora Glow */}
      {/*<div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-pink-500/20 blur-[130px]" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/20 blur-[120px]" />
      */}

      {/* Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-2xl shadow-[0_0_40px_rgba(255,255,255,.08)]"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-3 text-center text-pink-300 tracking-[0.25em] uppercase text-xs"
        >
          FOR MY FAVORITE PERSON
        </motion.p>

        <motion.h1
          initial={{ scale: .9 }}
          animate={{ scale: 1 }}
          transition={{ duration: .8 }}
          className="text-center text-4xl font-bold leading-tight"
        >
          Happy
          <br />
          Girlfriend Day ❤️
        </motion.h1>

        <div className="mt-8 min-h-[90px] text-center text-base leading-7 text-gray-200">
          <Typewriter
            words={[
              "Hey Beautiful...",
              "I made something just for you.",
              "Every scroll tells a little piece of our story."
            ]}
            loop={1}
            cursor
            cursorStyle="|"
            typeSpeed={55}
            deleteSpeed={30}
            delaySpeed={1700}
          />
        </div>

        <motion.button
          whileTap={{ scale: .96 }}
          whileHover={{ scale: 1.03 }}
          onClick={next}
          className="mt-10 w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-500 py-4 text-base font-semibold shadow-lg"
        >
          Begin Our Story →
        </motion.button>

        <motion.p
          animate={{ y: [0, 6, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2
          }}
          className="mt-8 text-center text-sm text-gray-400"
        >
          Swipe up ↓
        </motion.p>
      </motion.div>
    </section>
  );
}