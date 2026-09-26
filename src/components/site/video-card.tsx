"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import type { Video } from "@/content/site";
import { cn } from "@/lib/utils";

type VideoCardProps = {
  video: Video;
  label?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  frameClassName?: string;
  captionClassName?: string;
  showTitle?: boolean;
};

// Shows the YouTube thumbnail and only loads the player iframe on click.
export function VideoCard({
  video,
  label,
  priority,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className,
  frameClassName,
  captionClassName,
  showTitle = true,
}: VideoCardProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={cn("group flex flex-col gap-3", className)}>
      <div className={cn("relative aspect-video overflow-hidden rounded-2xl bg-muted ring-1 ring-border", frameClassName)}>
        {playing ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:ring-inset"
            aria-label={`Play: ${video.title}`}
          >
            <Image
              src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
              alt=""
              fill
              priority={priority}
              sizes={sizes}
              className="object-cover transition duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            {label && (
              <span className="absolute top-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                {label}
              </span>
            )}
            <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition group-hover:scale-110 group-hover:bg-brand group-hover:ring-brand">
              <Play className="size-5 translate-x-px fill-current" />
            </span>
          </button>
        )}
      </div>
      {showTitle && (
        <figcaption className={cn("px-1 text-sm text-pretty text-muted-foreground transition-colors group-hover:text-foreground", captionClassName)}>
          {video.title}
        </figcaption>
      )}
    </figure>
  );
}
