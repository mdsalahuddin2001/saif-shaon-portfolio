"use client";

import { Play, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";

import { yt } from "@/content/home";
import { cn } from "@/lib/utils";

const noop = () => () => {};

type Props = { video: string; title: string; className?: string; children: ReactNode };

/**
 * Wraps a thumbnail; click opens an animated YouTube modal.
 * Portalled to <body> because some triggers sit inside transformed (fanned) cards, which would trap `position: fixed`.
 */
export function VideoTrigger({ video, title, className, children }: Props) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  // false on the server and during hydration, so the portal never causes a mismatch.
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Play: ${title}`}
        className={cn("group relative block w-full text-left", className)}
      >
        {children}
        <span className="absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
          <Play className="size-6 translate-x-0.5 fill-current" />
        </span>
      </button>
      {mounted &&
        createPortal(
          <AnimatePresence onExitComplete={() => trigger.current?.focus()}>
            {open && <VideoModal video={video} title={title} onClose={() => setOpen(false)} />}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

function VideoModal({ video, title, onClose }: { video: string; title: string; onClose: () => void }) {
  // Mount the iframe once the panel has settled so the player's load doesn't stutter the entrance.
  const [ready, setReady] = useState(false);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    close.current?.focus();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
      <motion.div
        className="relative w-[min(92vw,1100px)]"
        initial={{ opacity: 0, scale: 0.92, y: 32 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16, transition: { duration: 0.2, ease: "easeIn" } }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        onAnimationComplete={(def) => (def as { opacity?: number }).opacity === 1 && setReady(true)}
      >
        <button
          ref={close}
          type="button"
          aria-label="Close video"
          onClick={onClose}
          className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <X className="size-5" />
        </button>
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10">
          {/* Thumbnail as a poster so the panel has content while the player loads. */}
          <Image src={yt(video)} alt="" fill sizes="92vw" className="object-cover opacity-60" />
          {ready && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1&rel=0`}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
