"use client";

interface ProductVideoProps {
  sku: string;
  poster: string;
}

export function ProductVideo({ sku, poster }: ProductVideoProps) {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      poster={poster}
      className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-105"
      onCanPlay={(e) => {
        e.currentTarget.playbackRate = 1.4;
      }}
    >
      <source src={`/videos/${sku}.mp4`} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}
