"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

import { videoTestimonials as v, yt } from "@/content/home";
import { LG, useMedia } from "@/lib/use-media";
import { Button, Section, SectionHead } from "../primitives";
import { VideoTrigger } from "../video-trigger";

// Replaces the template's "Meet our team". Like the template, the cards start fanned and
// flatten into a straight row as the section scrolls toward the centre of the viewport.
const fan = [
  { rotate: -14, y: 72, x: 90 },
  { rotate: -5, y: 12, x: 30 },
  { rotate: 5, y: 12, x: -30 },
  { rotate: 14, y: 72, x: -90 },
];

type Item = (typeof v.items)[number];

function Card({ t, i, progress, active }: { t: Item; i: number; progress: MotionValue<number>; active: boolean }) {
  const f = fan[i];
  const rotate = useTransform(progress, [0, 1], [active ? f.rotate : 0, 0]);
  const y = useTransform(progress, [0, 1], [active ? f.y : 0, 0]);
  const x = useTransform(progress, [0, 1], [active ? f.x : 0, 0]);
  return (
    <motion.li style={{ rotate, y, x }} className="origin-bottom">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ type: "spring", stiffness: 90, damping: 20, delay: i * 0.08 }}
        whileHover={{ y: -8 }}
      >
        <VideoTrigger
          video={t.video}
          title={`${t.name} — ${t.role}`}
          className="overflow-hidden rounded-2xl border border-line shadow-2xl shadow-black/20 transition-[border-color] hover:border-accent-line"
        >
          <div className="relative aspect-[9/14] bg-surface-2">
            <Image
              src={yt(t.video)}
              alt=""
              fill
              sizes="(min-width: 992px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/85" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <p className="text-lg/tight md:text-xl/tight">{t.name}</p>
              <p className="mt-0.5 text-sm tracking-normal text-white/70">{t.role}</p>
            </div>
          </div>
        </VideoTrigger>
      </motion.div>
    </motion.li>
  );
}

export function VideoTestimonials() {
  const list = useRef<HTMLUListElement>(null);
  const lg = useMedia(LG);
  // 0 when the row's top enters the bottom of the viewport → 1 when its centre reaches the viewport centre.
  const { scrollYProgress } = useScroll({ target: list, offset: ["start end", "center center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <Section id="testimonials">
      <SectionHead pill={v.pill} title={v.title}>
        <Button href={v.cta.href} className="mt-4">
          {v.cta.label}
        </Button>
      </SectionHead>
      <ul ref={list} className="mt-12 grid grid-cols-2 gap-4 lg:mt-20 lg:grid-cols-4 lg:gap-6">
        {v.items.map((t, i) => (
          <Card key={t.name} t={t} i={i} progress={progress} active={lg} />
        ))}
      </ul>
    </Section>
  );
}
