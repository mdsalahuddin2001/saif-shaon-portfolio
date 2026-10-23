"use client";

import { Check, Play } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { features } from "@/content/home";
import { cn } from "@/lib/utils";
import { Section, SectionHead } from "../primitives";
import { Reveal } from "../reveal";

// Bento grid inspired by clipse.framer.website: 2 rows of 3 with alternating widths (4·5·3 / 3·4·5 of 12).
const spans = ["lg:col-span-4", "lg:col-span-5", "lg:col-span-3", "lg:col-span-3", "lg:col-span-4", "lg:col-span-5"];
const ease = [0.22, 1, 0.36, 1] as const;

type Item = (typeof features.items)[number];
type Art<A extends Item["art"]> = { item: Extract<Item, { art: A }>; on: boolean };

/** Ring fills while the steps tick off one by one. */
function StoryArt({ item, on }: Art<"story">) {
  return (
    <div className="flex h-full items-center gap-6">
      <div className="relative size-20 shrink-0">
        <svg viewBox="0 0 80 80" className="size-full -rotate-90">
          <circle cx="40" cy="40" r="34" fill="none" strokeWidth="6" className="stroke-line" />
          <motion.circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            className="stroke-accent"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: on ? 0.8 : 0 }}
            transition={{ duration: 1.6, ease }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-display text-lg font-bold text-accent">
          {item.ring}
        </span>
      </div>
      <ul className="flex flex-col gap-1.5 text-sm tracking-normal">
        {item.steps.map((s, i) => (
          <motion.li
            key={s}
            className="flex items-center gap-2"
            initial={{ opacity: 0.35 }}
            animate={{ opacity: on ? 1 : 0.35 }}
            transition={{ duration: 0.4, delay: 0.4 + i * 0.45 }}
          >
            <motion.span
              className="flex size-4 items-center justify-center rounded-full bg-accent text-white"
              initial={{ scale: 0 }}
              animate={{ scale: on ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.4 + i * 0.45 }}
            >
              <Check className="size-2.5" strokeWidth={3.5} />
            </motion.span>
            {s}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** Two rows of platform chips drifting in opposite directions. */
function PlatformsArt({ item }: Art<"platforms">) {
  const row = [...item.platforms, ...item.platforms];
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 overflow-hidden mask-x-from-80% mask-x-to-100%">
      {[0, 1].map((r) => (
        <ul key={r} className={cn("flex w-max animate-marquee gap-2.5 [--duration:24s]", r === 1 && "[animation-direction:reverse]")}>
          {(r ? [...row].reverse() : row).map((p, i) => (
            <li key={i} className="rounded-lg border border-line bg-surface-2 px-4 py-2 text-sm tracking-normal text-muted">
              {p}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** Equalizer bars. */
function SoundArt() {
  const bars = [0.5, 0.8, 0.35, 1, 0.6, 0.9, 0.4, 0.75, 0.55, 0.95, 0.45, 0.7];
  return (
    <div className="flex h-full items-center justify-center gap-1.5">
      {bars.map((h, i) => (
        <span
          key={i}
          className="w-2 origin-center animate-eq rounded-full bg-gradient-to-t from-accent to-accent/40"
          style={{ height: `${h * 80}px`, "--duration": `${0.6 + (i % 4) * 0.15}s`, "--delay": `${-i * 0.13}s` } as CSSProperties}
        />
      ))}
    </div>
  );
}

/** Tool bars fill to each tool's level. */
function ToolsArt({ item, on }: Art<"tools">) {
  return (
    <ul className="flex h-full flex-col justify-center gap-3">
      {item.tools.map((t, i) => (
        <li key={t.label} className="flex items-center gap-3">
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#00005b] font-display text-xs font-bold"
            style={{ color: t.color }}
            title={t.name}
          >
            {t.label}
          </span>
          <span className="h-6 flex-1 overflow-hidden rounded-md bg-surface-2">
            <motion.span
              className="block h-full rounded-md"
              style={{ background: `linear-gradient(90deg, transparent, ${t.color})` }}
              initial={{ width: 0 }}
              animate={{ width: on ? `${t.level * 100}%` : 0 }}
              transition={{ duration: 1.2, ease, delay: 0.2 + i * 0.15 }}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Player mock: the playhead runs and the active chip cycles. */
function MotionArt({ item, on }: Art<"motion">) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setActive((a) => (a + 1) % item.chips.length), 1400);
    return () => clearInterval(id);
  }, [on, item.chips.length]);
  return (
    <div className="flex h-full items-center justify-center">
      <div className="w-full max-w-[272px] rounded-xl border border-line bg-surface-2 p-2.5">
        <div className="flex h-14 items-center justify-center rounded-lg bg-bg/60">
          <span className="flex size-6 items-center justify-center rounded-full bg-fg/15">
            <Play className="size-3 translate-x-px fill-current" />
          </span>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
          <motion.div
            className="h-full bg-accent"
            initial={{ width: "0%" }}
            animate={on ? { width: ["0%", "100%"] } : { width: "0%" }}
            transition={{ duration: 1.4 * item.chips.length, ease: "linear", repeat: Infinity }}
          />
        </div>
        <ul className="mt-2 flex gap-1.5">
          {item.chips.map((c, i) => (
            <li
              key={c}
              className={cn(
                "rounded-md px-2 py-0.5 text-xs tracking-normal transition-colors duration-300",
                i === active ? "bg-accent text-white" : "bg-fg/10 text-muted",
              )}
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Before / after panels; the "after" lines draw in. */
function BrandArt({ on }: Art<"brand">) {
  const widths = [0.85, 0.6, 1];
  return (
    <div className="grid h-full grid-cols-2 items-center gap-2.5">
      {(["Before", "After"] as const).map((label, p) => (
        <div
          key={label}
          className={cn(
            "flex h-[80%] flex-col justify-center gap-2 rounded-lg border p-3",
            p ? "border-accent-line bg-accent-soft" : "border-line bg-surface-2",
          )}
        >
          <span className={cn("text-xs tracking-normal uppercase", p ? "font-semibold text-accent" : "text-muted")}>{label}</span>
          {widths.map((w, i) =>
            p ? (
              <motion.span
                key={i}
                className="h-1.5 rounded-full bg-accent/80"
                initial={{ width: 0 }}
                animate={{ width: on ? `${w * 100}%` : 0 }}
                transition={{ duration: 0.9, ease, delay: 0.3 + i * 0.15 }}
              />
            ) : (
              <span key={i} className="h-1.5 rounded-full bg-fg/15" style={{ width: `${w * 70}%` }} />
            ),
          )}
        </div>
      ))}
    </div>
  );
}

function Illustration({ item, on }: { item: Item; on: boolean }) {
  switch (item.art) {
    case "story":
      return <StoryArt item={item} on={on} />;
    case "platforms":
      return <PlatformsArt item={item} on={on} />;
    case "sound":
      return <SoundArt />;
    case "tools":
      return <ToolsArt item={item} on={on} />;
    case "motion":
      return <MotionArt item={item} on={on} />;
    case "brand":
      return <BrandArt item={item} on={on} />;
  }
}

function FeatureCard({ item, i }: { item: Item; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const on = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={on ? { opacity: 1, y: 0 } : undefined}
      transition={{ type: "spring", stiffness: 90, damping: 20, delay: (i % 3) * 0.08 }}
      className={cn("card flex min-w-0 flex-col rounded-2xl p-5 lg:min-h-[260px]", spans[i])}
    >
      <div className="h-[130px]">
        <Illustration item={item} on={on} />
      </div>
      <h3 className="mt-5 font-display text-lg/tight font-bold tracking-[-0.01em]">{item.title}</h3>
      <p className="mt-2 text-sm/[1.5] tracking-[-0.02em] text-muted">{item.text}</p>
    </motion.li>
  );
}

export function Features() {
  return (
    <Section id="features">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHead align="left" pill={features.pill} title={features.title} accent={features.accent} />
        <Reveal as="p" className="max-w-[320px] text-muted md:text-right">
          {features.summary}
        </Reveal>
      </div>
      <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-12">
        {features.items.map((item, i) => (
          <FeatureCard key={item.title} item={item} i={i} />
        ))}
      </ul>
    </Section>
  );
}
