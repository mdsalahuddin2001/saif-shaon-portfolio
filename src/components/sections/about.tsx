"use client";

import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { about } from "@/content/home";
import { cn } from "@/lib/utils";
import { InlineVideo } from "../inline-video";
import { Button, h2, Section } from "../primitives";
import { Reveal } from "../reveal";
import { Socials } from "./contact";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z0-9]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

/** Counts up from 0 once scrolled into view. */
function Stat({ value, suffix, label, i }: (typeof about.stats)[number] & { i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, { duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, value, i]);
  return (
    <li ref={ref} className="text-center">
      <p className="font-display text-5xl/none font-semibold tracking-[-0.04em] tabular-nums md:text-6xl/none">
        <span aria-hidden>
          {n.toLocaleString("en-US")}
          {suffix}
        </span>
        <span className="sr-only">
          {value.toLocaleString("en-US")}
          {suffix}
        </span>
      </p>
      <p className="mt-3 text-base tracking-normal text-muted">{label}</p>
    </li>
  );
}

// Replaces "How it works". Layout from the client's reference: intro video card (Saif's Short) + bio, a "creators worked with"
// avatar strip, and four count-up stats. No client photos yet, so the avatars are greyscale initials (name on hover).
export function About() {
  const creators = [...about.creators, ...about.creators];
  return (
    <Section id="about">
      <div className="mx-auto grid max-w-[920px] items-center gap-10 md:grid-cols-[320fr_460fr] md:gap-12">
        {/* Intro Short (vertical) in place of the portrait; plays inside the card on click. */}
        <Reveal className="mx-auto w-full max-w-[340px]">
          <InlineVideo
            video={about.intro.video}
            title={about.intro.title}
            sizes="(min-width: 768px) 340px, 90vw"
            className="aspect-[9/16] rounded-2xl border border-line"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className={cn(h2, "text-[28px]/tight md:text-[32px]/tight lg:text-[32px]/tight")}>{about.title}</h2>
          <p className="mt-5 font-display text-xl font-semibold tracking-[-0.02em] text-accent">{about.name}</p>
          {about.bio.map((p, i) => (
            <p key={i} className={cn("text-base/[1.6] tracking-[-0.02em] text-muted", i === 0 ? "mt-3" : "mt-5")}>
              {p}
            </p>
          ))}
          <div className="mt-8">
            <Socials />
          </div>
          <Button href={about.cta.href} className="mt-6 rounded-full px-5 py-2.5 text-sm">
            {about.cta.label}
          </Button>
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-16 flex max-w-[820px] items-center gap-6 md:mt-20">
        <p className="shrink-0 text-base/tight tracking-normal">
          {about.creatorsTitle[0]}
          <br />
          {about.creatorsTitle[1]}
        </p>
        <div aria-hidden className="min-w-0 flex-1 overflow-hidden mask-x-from-80% mask-x-to-100% py-2">
          <ul className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused] [--duration:28s]">
            {creators.map((name, i) => (
              <li key={i} className="group relative">
                <span
                  title={name}
                  className="flex size-[52px] items-center justify-center rounded-lg border border-line bg-surface-2 font-display text-base font-bold text-muted grayscale transition-all duration-300 group-hover:border-accent-line group-hover:bg-accent group-hover:text-white group-hover:grayscale-0"
                >
                  {initials(name)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <ul className="sr-only">
        {about.creators.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      <motion.h3
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-20 text-center font-display text-2xl font-medium tracking-[-0.03em] md:text-[28px]"
      >
        {about.statsTitle}
      </motion.h3>
      <ul className="mx-auto mt-12 grid max-w-[920px] grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
        {about.stats.map((s, i) => (
          <Stat key={s.label} {...s} i={i} />
        ))}
      </ul>
    </Section>
  );
}
