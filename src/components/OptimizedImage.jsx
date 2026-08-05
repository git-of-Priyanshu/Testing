import { useState } from "react";

export default function OptimizedImage({
  src,
  alt,
  priority = false,
  className = "",
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>

      {/* Skeleton */}

      <div
        className={`absolute inset-0 rounded-[28px] bg-white/5 transition-opacity duration-500 ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Image */}

      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "low"}
        onLoad={() => setLoaded(true)}
        draggable={false}
        className={`h-full w-full object-cover select-none transition-all duration-700 ${
          loaded
            ? "opacity-100 scale-100"
            : "opacity-0 scale-105"
        }`}
      />

    </div>
  );
}