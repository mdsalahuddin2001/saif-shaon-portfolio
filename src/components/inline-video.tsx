"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { yt } from "@/content/home";
import { cn } from "@/lib/utils";

type Props = { video: string; title: string; sizes: string; className?: string };

/**
 * Click-to-play YouTube embed that plays in place (used for the vertical About intro Short).
 * Until clicked it is just a lazy thumbnail + button, so no YouTube scripts or iframes load.
 */
export function InlineVideo({ video, title, sizes, className }: Props) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-black", className)}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${title}`} className="group absolute inset-0">
          <Image
            src={yt(video)}
            alt=""
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
          <span className="absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
            <Play className="size-6 translate-x-0.5 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}
