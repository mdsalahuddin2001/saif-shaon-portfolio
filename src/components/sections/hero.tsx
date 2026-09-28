import Image from "next/image";

import { HeroVideo } from "@/components/hero-video";
import { Reveal, SplitText } from "@/components/reveal";
import { Button } from "@/components/primitives";
import { hero } from "@/content/home";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden px-5 pt-[116px] pb-10 md:px-[30px] md:pt-[150px] md:pb-[100px] lg:px-10 lg:pb-[140px]">
      {/* Ambient side glow */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[1339px] overflow-hidden opacity-65">
        <Image src="/media/hero-bg.png" alt="" width={1200} height={1339} className="absolute top-0 left-0 h-[1607px] w-full object-cover opacity-62" />
        <Image src="/media/hero-bg.png" alt="" width={1200} height={1339} className="absolute -top-[268px] left-0 h-[1607px] w-full object-cover" />
      </div>

      <div className="relative mx-auto flex max-w-[1320px] flex-col items-center text-center">
        <Reveal>
          <span className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-glass px-3 text-sm/[19.6px] backdrop-blur-[8px]">
            <span className="flex size-3 animate-pulse-dot items-center justify-center">
              <span className="size-1.5 rounded-full bg-blue shadow-[0_0_10px_rgb(0,122,187),0_0_20px_rgb(0,99,186)]" />
            </span>
            {hero.pill}
          </span>
        </Reveal>
        <SplitText
          as="h1"
          lines={[hero.title]}
          delay={0.1}
          className="mt-4 max-w-[800px] text-[38px]/[1.1] tracking-[-0.05em] md:text-[54px]/[1] lg:text-[64px]/[1]"
        />
        <Reveal as="p" delay={0.3} className="mt-4 max-w-[350px] text-sm/[1.4] text-muted md:max-w-[450px] lg:text-base/[1.4]">
          {hero.summary}
        </Reveal>
        <Reveal delay={0.4} className="mt-6 md:mt-[27px]">
          <Button href={hero.cta.href}>{hero.cta.label}</Button>
        </Reveal>
        <Reveal delay={0.5} className="mt-7 flex items-center gap-2">
          <span className="flex">
            {hero.avatars.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt=""
                width={30}
                height={30}
                className={cn("size-[30px] rounded-full border-2 border-bg object-cover", i > 0 && "-ml-3")}
              />
            ))}
          </span>
          <span className="text-sm/[19.6px] text-muted">{hero.trusted}</span>
        </Reveal>

        <Reveal delay={0.6} className="mt-8 w-full max-w-[1000px] md:mt-10">
          <div className="relative rounded-[15px] p-1 after:pointer-events-none after:absolute after:inset-0 after:rounded-[15px] after:border-[3px] after:border-blue-2/20">
            <HeroVideo src={hero.video} poster={hero.poster} />
          </div>
        </Reveal>

        <h2 className="mt-8 text-base/[1.3] font-medium tracking-[-0.01em] text-muted md:mt-10 md:text-lg/[1.3] lg:text-xl/[1.3]">{hero.logosTitle}</h2>
      </div>
      <div className="relative mt-6 overflow-hidden">
        <ul className="flex w-max animate-marquee items-center [--duration:30s]">
          {[0, 1].map((dup) =>
            hero.logos.map(([id, w, h]) => (
              <li key={`${dup}-${id}`} aria-hidden={dup === 1} className="mr-[60px] shrink-0">
                <svg width={w} height={h} preserveAspectRatio="none" aria-label={dup ? undefined : "Client logo"} role="img">
                  <use href={`#${id}`} />
                </svg>
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
