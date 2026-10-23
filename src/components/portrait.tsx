import Image from "next/image";
import { useId } from "react";

import { portrait } from "@/content/home";

type Props = { src?: string | null; sizes: string; priority?: boolean; className?: string };

/** A photo of Saif (`src`, defaulting to `portrait` in home.ts), or a theme-aware head-and-shoulders silhouette until one is supplied. */
export function Portrait({ src = portrait, sizes, priority, className }: Props) {
  const id = useId();
  if (src) return <Image src={src} alt="" fill priority={priority} sizes={sizes} className={className} />;
  return (
    <svg viewBox="0 0 600 760" aria-hidden className="h-full w-auto max-w-none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-fg)" stopOpacity="0.16" />
          <stop offset="1" stopColor="var(--color-fg)" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <ellipse cx="300" cy="250" rx="128" ry="150" fill={`url(#${id})`} />
      <path d="M40 760c0-180 110-300 260-300s260 120 260 300z" fill={`url(#${id})`} />
    </svg>
  );
}
