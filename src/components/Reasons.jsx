import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
/*import FloatingStars from "./FloatingStars";*/

const reasons = [
  "Because your smile brightens my darkest days. ❤️",
  "Because you are you and that's the most beautiful ❤️",
  "Because every moment with you feels special.",
  "Because you make ordinary days unforgettable.",
  "Because you're simply you, and that's enough."
];

// ❤️ Change this
const START_DATE = new Date("2026-02-08");

function getTimeTogether() {
  const now = new Date();

  const diff = now - START_DATE;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor(diff / (1000 * 60))
  };
}

export default function Reasons() {

  const [currentReason, setCurrentReason] = useState(0);

  const { days, hours, minutes } = getTimeTogether();

  const nextReason = () => {
    if (currentReason < reasons.length) {
      setCurrentReason(prev => prev + 1);
    }
  };

  return (
    <section className="story-section relative flex min-h-screen items-center justify-center overflow-hidden px-6">

      {/* <FloatingStars /> */}

      {/* Aurora */}

      {/*<div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-pink-500/20 blur-[130px]" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/20 blur-[120px]" />
      */}
      <motion.div

        initial={{ opacity: 0, y: 40 }}

        whileInView={{ opacity: 1, y: 0 }}

        viewport={{ once: true }}

        transition={{ duration: .8 }}

        onClick={nextReason}

        className="relative z-20 w-full max-w-md rounded-[30px] border border-white/10 bg-white/5 p-7 backdrop-blur-md"

      >

        <p className="text-center text-xs uppercase tracking-[0.35em] text-pink-300">
          Why I Lubbbbbb Youuuu
        </p>

        <h2 className="mt-4 text-center text-3xl font-bold">
          Five Little Reasons ❤️
        </h2>

        {/* Progress */}

        {currentReason < reasons.length && (

          <p className="mt-5 text-center text-sm text-pink-300">

            {currentReason + 1} / {reasons.length}

          </p>

        )}

        {/* Reason */}

        <div className="mt-10 min-h-[120px] flex items-center justify-center">

          <AnimatePresence mode="wait">

            {currentReason < reasons.length ? (

              <motion.div

                key={currentReason}

                initial={{
                  opacity: 0,
                  y: 30
                }}

                animate={{
                  opacity: 1,
                  y: 0
                }}

                exit={{
                  opacity: 0,
                  y: -30
                }}

                transition={{
                  duration: .45
                }}

                className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-lg leading-8 text-gray-200"

              >

                {reasons[currentReason]}

              </motion.div>

            ) : (

              <motion.div

                key="counter"

                initial={{
                  opacity: 0,
                  scale: .9
                }}

                animate={{
                  opacity: 1,
                  scale: 1
                }}

                className="w-full"

              >

                <div className="rounded-2xl border border-pink-500/20 bg-pink-500/10 p-5 text-center">

                  <p className="text-sm uppercase tracking-widest text-pink-300">
                    Together For
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-4">

                    <div>

                      <h3 className="text-3xl font-bold">

                        {days}

                      </h3>

                      <p className="text-xs text-gray-400">

                        Days

                      </p>

                    </div>

                    <div>

                      <h3 className="text-3xl font-bold">

                        {hours}

                      </h3>

                      <p className="text-xs text-gray-400">

                        Hours

                      </p>

                    </div>

                    <div>

                      <h3 className="text-3xl font-bold">

                        {minutes}

                      </h3>

                      <p className="text-xs text-gray-400">

                        Minutes

                      </p>

                    </div>

                  </div>

                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

        {/* Button */}

        {currentReason < reasons.length ? (

          <button

            onClick={nextReason}

            className="mt-10 w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-500 py-4 font-semibold transition active:scale-95"

          >

            Next ❤️

          </button>

        ) : (

          <p className="mt-8 animate-pulse text-center text-sm text-gray-400">

            One more surprise awaits ↓

          </p>

        )}

      </motion.div>

    </section>
  );
}