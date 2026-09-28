"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { Icon } from "./primitives";

export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-[992/600] overflow-hidden rounded-[10px] bg-black">
      <video ref={ref} src={src} controls={playing} playsInline preload="none" className="size-full object-cover" />
      {!playing && (
        <button
          type="button"
          aria-label="Play video"
          onClick={() => {
            setPlaying(true);
            ref.current?.play();
          }}
          className="group absolute inset-0"
        >
          <Image src={poster} alt="" fill preload sizes="(min-width: 1200px) 992px, 100vw" className="object-cover" />
          <span className="absolute top-1/2 left-1/2 flex size-14 -translate-1/2 items-center justify-center rounded-[20px] border border-line bg-white/50 backdrop-blur-[10px] transition-transform duration-300 group-hover:scale-110 md:size-[72px]">
            <Icon id="i-play" color="#fff" className="size-6 md:size-8" />
          </span>
        </button>
      )}
    </div>
  );
}
