import { useMemo } from "react";

export default function AnimatedBackground() {
  const stars = useMemo(
    () =>
      Array.from({ length: 55 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.6 + 0.3,
        delay: Math.random() * 5,
        duration: Math.random() * 4 + 3,
      })),
    []
  );

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#050816]">

      {/* Aurora 1 */}
      <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-pink-500/10 blur-3xl" />

      {/* Aurora 2 */}
      <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-purple-500/10 blur-3xl" />

      {/* Stars */}
      {stars.map((star, index) => (
        <span
          key={index}
          className="absolute animate-pulse rounded-full bg-white"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}

    </div>
  );
}