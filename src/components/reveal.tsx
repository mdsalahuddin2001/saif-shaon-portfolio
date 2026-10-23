"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const tags = { div: motion.div, li: motion.li, h1: motion.h1, p: motion.p };

type RevealProps = { as?: keyof typeof tags; delay?: number; className?: string; children: ReactNode };

/** Spring fade + rise + de-blur when scrolled into view (once). */
export function Reveal({ as = "div", delay = 0, className, children }: RevealProps) {
  const Tag = tags[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ type: "spring", stiffness: 90, damping: 20, delay }}
    >
      {children}
    </Tag>
  );
}
