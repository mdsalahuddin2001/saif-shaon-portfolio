"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

import { cn } from "@/lib/utils";

function useInView<T extends Element>(margin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, inView] as const;
}

type RevealProps = { as?: ElementType; delay?: number; className?: string; children: ReactNode };

/** Blur + fade + rise in when scrolled into view. */
export function Reveal({ as: Tag = "div", delay = 0, className, children }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={cn("reveal", inView && "is-in", className)} style={{ "--delay": `${delay}s` } as CSSProperties}>
      {children}
    </Tag>
  );
}

type SplitProps = { as?: ElementType; lines: readonly string[]; delay?: number; className?: string };

/** Letter-by-letter blur reveal. Each entry in `lines` is forced onto its own line from tablet up. */
export function SplitText({ as: Tag = "h2", lines, delay = 0, className }: SplitProps) {
  const [ref, inView] = useInView<HTMLElement>();
  let i = 0;
  return (
    <Tag
      ref={ref}
      aria-label={lines.join(" ")}
      className={cn(inView && "is-in", className)}
      style={{ "--delay": `${delay}s` } as CSSProperties}
    >
      {lines.map((line, l) => (
        <span key={l} aria-hidden>
          {l > 0 && <br className="max-md:hidden" />}
          {l > 0 && " "}
          {line.split(" ").map((word, w) => (
            <span key={w}>
              {w > 0 && " "}
              <span className="inline-block whitespace-nowrap">
                {[...word].map((ch, c) => (
                  <span key={c} className="split-char" style={{ "--i": i++ } as CSSProperties}>
                    {ch}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

/** Counts from 0 to `value` once visible. */
export function Counter({ value, className }: { value: number; className?: string }) {
  const [ref, inView] = useInView<HTMLParagraphElement>();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 2000;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return (
    <p ref={ref} className={className}>
      <span aria-hidden>{n.toLocaleString("en-US")}+</span>
      <span className="sr-only">{value.toLocaleString("en-US")}+</span>
    </p>
  );
}
