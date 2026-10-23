"use client";

import { MessageCircle } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

import { hero, yt } from "@/content/home";
import { cn } from "@/lib/utils";
import { Container, h6 } from "../primitives";
import { Portrait } from "../portrait";
import { VideoTrigger } from "../video-trigger";

const ease = [0.22, 1, 0.36, 1] as const;
const poster = "font-poster text-[clamp(104px,26vw,150px)]/[0.92] uppercase md:text-[clamp(150px,13.9vw,200px)]/none";

/** Giant display word whose letters rise out of a mask, one after another. */
function PosterWord({ word, delay, className }: { word: string; delay: number; className?: string }) {
  return (
    <span aria-hidden className={cn("flex overflow-hidden", className)}>
      {[...word].map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "105%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, ease, delay: delay + i * 0.06 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

// Layout from volta-sunday.framer.media: portrait centre-stage, the name split into two giant
// words (one top-right over the portrait, one bottom-left), an about blurb and a "latest work" card.
export function Hero() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  // Portrait sinks and words lift slightly as the hero scrolls away.
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const wordsY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const [first, last] = hero.name;

  return (
    <section ref={section} id="top" className="relative isolate overflow-hidden">
      {/* Soft top spotlight (CSS gradient, no image). */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(45%_70%_at_60%_0%,color-mix(in_oklab,var(--color-fg)_12%,transparent),transparent_70%)]"
      />

      <motion.div
        style={{ y: portraitY }}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease }}
        className="pointer-events-none absolute inset-x-0 top-[28%] z-10 flex h-[44%] justify-center md:top-auto md:bottom-0 md:left-[30%] md:h-[72%] lg:left-[16%] lg:h-[88%]"
      >
        <Portrait src={hero.photo} priority sizes="(min-width: 768px) 60vw, 100vw" className="object-contain object-bottom" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg to-transparent" />
      </motion.div>

      <Container className="relative flex min-h-svh flex-col pt-32 pb-10 md:pt-44 lg:min-h-[900px] lg:px-[clamp(40px,12.8vw,184px)]">
        <h1 className="sr-only">
          {first} {last} — {hero.label}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.5 }}
          className="relative z-20 max-w-[300px] lg:absolute lg:top-[176px]"
        >
          <MessageCircle className="size-7" strokeWidth={1.25} />
          <p className="mt-2 text-xs tracking-[-0.04em] text-muted">{hero.about}</p>
          <p className="mt-4 text-base/[1.6] tracking-[-0.03em]">{hero.blurb}</p>
        </motion.div>

        <div className="mt-auto flex flex-col pt-16">
          {/* "SAIF" sits behind the photo; "SHAON" and the card stay in front. */}
          <motion.div style={{ y: wordsY }} className="relative z-0 md:self-end">
            <PosterWord word={first} delay={0.15} className={poster} />
          </motion.div>

          <motion.div style={{ y: wordsY }} className="relative z-20 mt-6 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between lg:mt-14">
            <div>
              <motion.p
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.7 }}
                className="flex items-center gap-6 text-xs tracking-[-0.04em] uppercase"
              >
                <span className="h-0.5 w-12 bg-accent" />
                {hero.label}
              </motion.p>
              <PosterWord word={last} delay={0.35} className={cn(poster, "mt-1")} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.9 }}
              className="w-full shrink-0 rounded-2xl bg-invert p-5 text-invert-fg shadow-2xl shadow-black/30 md:w-[265px]"
            >
              <div className="flex items-center justify-between text-xs tracking-[-0.04em]">
                <span>{hero.latest.label}</span>
                <span className="rounded-full border border-current/40 px-2.5 py-1">{hero.latest.year}</span>
              </div>
              <p className="mt-5 font-poster text-[28px]/[1.4] uppercase">{hero.latest.title}</p>
              <VideoTrigger
                video={hero.latest.video}
                title={hero.latest.title}
                className="mt-3 overflow-hidden rounded-lg [&>span]:size-11 [&_svg]:size-4"
              >
                <div className="relative aspect-[225/106]">
                  <Image
                    src={yt(hero.latest.video)}
                    alt=""
                    fill
                    sizes="265px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </VideoTrigger>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/** Client-name marquee (was inside the old hero). */
export function Clients() {
  const logos = [...hero.clients, ...hero.clients];
  return (
    <section aria-label="Clients" className="py-12 lg:py-16">
      <Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
        <h2 className={cn(h6, "shrink-0 font-medium tracking-normal")}>{hero.logosTitle}</h2>
        <div className="relative min-w-0 flex-1 overflow-hidden mask-x-from-85% mask-x-to-100%">
          <ul className="flex w-max animate-marquee gap-12 [--duration:30s]">
            {logos.map((name, i) => (
              <li
                key={i}
                aria-hidden={i >= hero.clients.length}
                className="font-display text-2xl font-bold tracking-[-0.04em] whitespace-nowrap text-muted"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
