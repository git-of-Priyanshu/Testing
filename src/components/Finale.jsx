import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
/*import FloatingStars from "./FloatingStars";*/

export default function Finale() {

  useEffect(() => {

    const duration = 2500;

    const end = Date.now() + duration;

    const interval = setInterval(() => {

      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }

      confetti({
        particleCount: 3,
        spread: 70,
        startVelocity: 28,
        origin: {
          x: Math.random(),
          y: Math.random() * 0.4
        }
      });

    }, 180);

    return () => clearInterval(interval);

  }, []);

  const replay = () => {

    window.scrollTo({

      top: 0,

      behavior: "smooth"

    });

  };

  return (

    <section className="story-section relative flex min-h-screen items-center justify-center overflow-hidden px-6">

      {/* <FloatingStars /> */}

      {/* Aurora */}

      {/*<div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-pink-500/20 blur-[130px]" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/20 blur-[120px]" />
      */}
      <motion.div

        initial={{
          opacity:0,
          y:40
        }}

        whileInView={{
          opacity:1,
          y:0
        }}

        viewport={{
          once:true
        }}

        transition={{
          duration:1
        }}

        className="relative z-20 w-full max-w-md text-center"

      >

        {/* Heart */}

       <div className="heartbeat flex justify-center">

  <div className="heartbeat relative flex justify-center">

  <div className="absolute h-36 w-36 rounded-full bg-pink-500/20 blur-3xl"></div>

  <span className="relative text-7xl sm:text-8xl drop-shadow-[0_0_18px_rgba(236,72,153,0.55)]">
    💜
  </span>

</div>

</div>

        <h2 className="mt-8 text-4xl font-bold">

          Happy

          <br />

          Girlfriend Day

        </h2>

        <p className="mt-8 leading-8 text-gray-300">

          Thank you for being my happiness,

          my peace,

          my biggest smile,

          and my favorite person.

        </p>

        {/*<p className="mt-8 text-lg italic text-pink-300">

          "Every love story is beautiful,

          but ours is my favorite."

        </p>*/}

        <button

          onClick={replay}

          className="mt-12 w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-500 py-4 font-semibold shadow-lg transition active:scale-95"

        >

          Replay Our Story ❤️

        </button>

      </motion.div>

    </section>

  );

}