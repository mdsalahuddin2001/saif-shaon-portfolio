"use client";

import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { testimonials } from "@/content/home";
import { cn } from "@/lib/utils";
import { Section, SectionHead } from "../primitives";
import { Reveal } from "../reveal";

const arrow = "flex size-8 items-center justify-center rounded-full border border-fg transition-colors hover:bg-fg hover:text-bg";

// Slides enter from the side you're heading towards and leave the other way.
const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 48, filter: "blur(6px)" }),
  center: { opacity: 1, x: 0, filter: "blur(0px)" },
  exit: (dir: number) => ({ opacity: 0, x: dir * -48, filter: "blur(6px)" }),
};

/** Quote slider: left monogram panel, right card with directional slide transitions. */
export function Testimonials() {
  const [[i, dir], setState] = useState([0, 1]);
  const n = testimonials.items.length;
  const go = (d: number) => setState(([c]) => [(c + d + n) % n, d]);
  const jump = (k: number) => setState(([c]) => [k, k > c ? 1 : -1]);
  const current = testimonials.items[i];
  const initials = current.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <Section id="stories">
      <SectionHead pill={testimonials.pill} title={testimonials.title} />
      <Reveal className="mt-12 grid gap-6 lg:mt-20 lg:grid-cols-[443fr_885fr] lg:gap-8">
        {/* No client portraits yet — a monogram panel stands in (placeholder). */}
        <div className="card glow-blue relative flex items-center justify-center overflow-hidden rounded-lg max-lg:hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={initials + i}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[160px] font-medium tracking-[-0.06em] text-fg/10"
            >
              {initials}
            </motion.span>
          </AnimatePresence>
          <Quote className="absolute top-8 left-8 size-10 text-accent" />
        </div>
        <div className="card glow-red relative grid min-h-[460px] overflow-hidden rounded-lg p-6 lg:min-h-[520px]">
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.figure
              key={i}
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="col-start-1 row-start-1 flex flex-col"
            >
              <blockquote className="text-xl/[1.3] tracking-[-0.02em] md:text-[28px]/[1.4]">“{current.quote}”</blockquote>
              <figcaption className="mt-10 mb-20">
                <p className="text-xl md:text-[28px]/[1.2]">{current.name}</p>
                <p className="mt-1 text-base tracking-normal text-muted">{current.role}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <div className="absolute inset-x-6 bottom-6 flex items-center justify-between">
            <div className="flex gap-4">
              <button type="button" aria-label="Previous testimonial" className={arrow} onClick={() => go(-1)}>
                <ArrowLeft className="size-4" />
              </button>
              <button type="button" aria-label="Next testimonial" className={arrow} onClick={() => go(1)}>
                <ArrowRight className="size-4" />
              </button>
            </div>
            <p aria-live="polite" className="text-lg text-muted tabular-nums">
              {i + 1}/{n}
            </p>
          </div>
        </div>
      </Reveal>
      <div className="mt-8 flex justify-center gap-2">
        {testimonials.items.map((t, k) => (
          <button
            key={t.name}
            type="button"
            aria-label={`Show testimonial ${k + 1}`}
            aria-current={k === i}
            onClick={() => jump(k)}
            className={cn("h-2 rounded-full transition-all duration-300", k === i ? "w-6 bg-fg" : "w-2 bg-fg/30")}
          />
        ))}
      </div>
    </Section>
  );
}
