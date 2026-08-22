"use client";

import { Play } from "lucide-react";

interface ProductVideoProps {
  sku: string;
  poster: string;
}

export function ProductVideo({ sku, poster }: ProductVideoProps) {
  return (
    <>
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={poster}
        className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-105"
        aria-label={`${sku} product video`}
      >
        <source src={`/videos/${sku}.mp4`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {/* Video badge so the right column is clearly a video, not a duplicate photo */}
      <div className="pointer-events-none absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-[var(--color-ink-900)]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-oat-tan)] backdrop-blur-sm">
        <Play aria-hidden className="h-3 w-3 fill-current" />
        <span>Video</span>
      </div>
    </>
  );
}
