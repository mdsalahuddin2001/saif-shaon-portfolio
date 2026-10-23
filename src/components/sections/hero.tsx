import { bookCall, hero } from "@/content/home";
import { cn } from "@/lib/utils";
import { Button, Container, h1, h6 } from "../primitives";
import { Reveal } from "../reveal";

// Clean variant of the template hero: no background video/image, no editor mock-up.
export function Hero() {
  const logos = [...hero.clients, ...hero.clients];
  return (
    <section id="top" className="pt-36 pb-16 md:pt-44 lg:pb-20">
      <Container className="flex flex-col items-center text-center">
        <Reveal>
          <span className="inline-flex rounded-lg border border-line-strong px-3 py-2 text-base tracking-normal">{hero.pill}</span>
        </Reveal>
        <Reveal delay={0.1} as="h1" className={cn(h1, "mt-4 max-w-[560px] text-balance")}>
          {hero.title[0]} <br className="max-md:hidden" />
          {hero.title[1]}
        </Reveal>
        <Reveal delay={0.2} as="p" className="mt-4 max-w-[560px] text-pretty">
          {hero.summary}
        </Reveal>
        <Reveal delay={0.3} className="mt-8 flex flex-wrap justify-center gap-2">
          <Button href={bookCall.href}>{bookCall.label}</Button>
          <Button href={hero.secondary.href} variant="outline">
            {hero.secondary.label}
          </Button>
        </Reveal>
      </Container>

      <Container className="mt-24 flex flex-col gap-6 md:mt-32 lg:flex-row lg:items-center lg:gap-10">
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
