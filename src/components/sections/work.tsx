"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { work, yt } from "@/content/home";
import { cn } from "@/lib/utils";
import { Container, SectionHead } from "../primitives";
import { VideoTrigger } from "../video-trigger";

const arrow =
  "flex size-8 items-center justify-center rounded-full border border-fg transition-colors hover:bg-fg hover:text-bg disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-fg";

/** Case-study carousel: native scroll-snap track with arrow + dot controls. */
export function Work() {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.children[0] as HTMLElement | undefined;
      if (!card) return;
      setActive(Math.round(el.scrollLeft / (card.offsetWidth + 18)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <section id="work" className="py-16 lg:py-20">
      <Container>
        <SectionHead pill={work.pill} title={work.title} />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <ul
          ref={track}
          className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-[18px] overflow-x-auto px-5 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10"
        >
          {work.items.map((w) => (
            <li key={w.video} className="w-[85%] shrink-0 snap-start md:w-[calc((100%-18px)/2)] lg:w-[calc((100%-36px)/3)]">
              <VideoTrigger video={w.video} title={`${w.title} — ${w.client}`} className="overflow-hidden rounded-xl">
                <div className="relative aspect-[4/5] bg-surface-2 md:aspect-[452/460]">
                  <Image src={yt(w.video)} alt="" fill sizes="(min-width: 992px) 33vw, (min-width: 768px) 50vw, 85vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/80" />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-6 text-center text-white">
                    <span className="font-display text-xl font-bold tracking-tight opacity-90">{w.client}</span>
                    <h3 className="line-clamp-2 font-display text-xl/[1.35] font-medium tracking-[-0.02em] md:text-2xl/[1.35]">{w.title}</h3>
                    {w.tags.length > 0 && (
                      <ul className="flex flex-wrap justify-center gap-2" aria-label={`${w.client} audience`}>
                        {w.tags.map((t) => (
                          <li key={t} className="rounded-full border border-white/60 px-3 py-1.5 text-sm tracking-normal">
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </VideoTrigger>
            </li>
          ))}
        </ul>
        <div className="relative mt-8 flex items-center">
          <div className="flex gap-4">
            <button type="button" aria-label="Previous" className={arrow} disabled={active === 0} onClick={() => go(active - 1)}>
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next"
              className={arrow}
              disabled={active >= work.items.length - 1}
              onClick={() => go(active + 1)}
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="absolute left-1/2 flex -translate-x-1/2 gap-1.5">
            {work.items.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === active}
                onClick={() => go(i)}
                className={cn("size-2 rounded-full transition-colors", i === active ? "bg-fg" : "bg-fg/30")}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
