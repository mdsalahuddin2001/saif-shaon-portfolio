"use client";

import { BadgeCheck, Clapperboard, Lightbulb } from "lucide-react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

import { how } from "@/content/home";
import { cn } from "@/lib/utils";
import { LG, useMedia } from "@/lib/use-media";
import { h3, Section, SectionHead } from "../primitives";
import { Reveal } from "../reveal";

const icons = { idea: Lightbulb, edit: Clapperboard, polish: BadgeCheck };
// How far each card tilts back once the next one slides over it (last card stays flat).
const tilt = [-5, -3, 0];

type Step = (typeof how.steps)[number];

function StepCard({ s, i, progress, active }: { s: Step; i: number; progress: MotionValue<number>; active: boolean }) {
  const n = how.steps.length;
  // Card i is covered while the list scrolls through its slice [i/n, (i+1)/n].
  const range = [i / n, (i + 1) / n];
  const rotate = useTransform(progress, range, [0, active ? tilt[i] : 0]);
  const scale = useTransform(progress, range, [1, active && tilt[i] ? 0.94 : 1]);
  const Icon = icons[s.icon];
  return (
    <motion.li
      style={{ rotate, scale, top: 140 + i * 24 }}
      className="card glow-blue origin-top rounded-xl p-6 shadow-xl shadow-black/10 lg:sticky lg:min-h-80 lg:p-8"
    >
      <span className="flex size-12 items-center justify-center rounded-lg border border-line bg-surface-2 text-accent">
        <Icon className="size-6" strokeWidth={1.5} />
      </span>
      <h3 className={cn(h3, "mt-12 lg:mt-20")}>{s.title}</h3>
      <p className="mt-3 max-w-[440px] text-base text-muted">{s.text}</p>
    </motion.li>
  );
}

export function Process() {
  const list = useRef<HTMLOListElement>(null);
  const lg = useMedia(LG);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 140px", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  // The inner orbit in the 48h card slowly turns with the same scroll.
  const orbit = useTransform(progress, [0, 1], [0, 90]);

  return (
    <Section id="process">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHead align="left" pill={how.pill} title={how.title} />
          <ol ref={list} className="mt-12 flex flex-col gap-6 lg:mt-16 lg:gap-24 lg:pb-12">
            {how.steps.map((s, i) => (
              <StepCard key={s.title} s={s} i={i} progress={progress} active={lg} />
            ))}
          </ol>
        </div>
        <div>
          <Reveal className="card glow-red relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl lg:sticky lg:top-28">
            <div className="relative size-48 -translate-x-10 md:size-72 md:-translate-x-16">
              <span className="absolute inset-0 rounded-full border border-line-strong" />
              <motion.span
                style={{ rotate: orbit }}
                className="absolute top-[4%] left-[36%] size-[76%] rounded-full border border-line-strong"
              >
                <span className="absolute top-[18%] right-[4%] size-2.5 rounded-full bg-accent" />
              </motion.span>
              <div className="absolute top-[40%] left-[88%] text-left">
                <p className="font-display text-[40px]/none font-medium tracking-[-0.05em]">{how.stat.value}</p>
                <p className="mt-2 whitespace-nowrap">{how.stat.label}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
