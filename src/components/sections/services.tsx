import { Clapperboard, Megaphone, Radio, Sparkles, Wand2 } from "lucide-react";

import { services } from "@/content/home";
import { cn } from "@/lib/utils";
import { Button, h6, Section, SectionHead } from "../primitives";
import { Reveal } from "../reveal";

type Art = (typeof services.items)[number]["art"];

const chip = "absolute rounded-full border border-line-strong bg-surface px-3 py-1.5 text-sm tracking-normal";

/** CSS-only stand-ins for the template's per-card illustrations. */
function Illustration({ art }: { art: Art }) {
  if (art === "youtube")
    return (
      <div className="glow-blue relative flex h-full items-center justify-center">
        <span className={cn(chip, "top-4 right-4")}>Resolution: 1080p</span>
        <div className="flex size-32 items-center justify-center rounded-md border border-dashed border-line-strong">
          <Clapperboard className="size-12 text-muted" strokeWidth={1.25} />
        </div>
        <span className={cn(chip, "bottom-4 left-4")}>Color Correction</span>
      </div>
    );
  if (art === "ads")
    return (
      <div className="glow-red relative flex h-full items-center justify-center gap-4">
        <span className="rounded border border-accent px-1.5 py-0.5 text-xs font-semibold tracking-normal text-accent">ADS</span>
        <div className="flex size-32 items-center justify-center rounded-md border border-dashed border-line-strong">
          <Megaphone className="size-14 text-muted" strokeWidth={1.25} />
        </div>
      </div>
    );
  return (
    <div className="relative flex h-full items-center justify-center bg-[radial-gradient(60%_60%_at_100%_100%,rgb(20_184_166/14%),transparent)]">
      <div className="absolute size-40 rounded-full border border-dashed border-line-strong" />
      <Sparkles className="absolute top-[calc(50%-92px)] size-5 text-teal-500" />
      <Wand2 className="absolute left-[calc(50%-90px)] size-5 text-teal-500" />
      <Radio className="size-12 text-teal-500" strokeWidth={1.5} />
    </div>
  );
}

export function Services() {
  return (
    <Section id="services">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHead align="left" pill={services.pill} title={services.title} />
        <Reveal>
          <Button href={services.action.href}>{services.action.label}</Button>
        </Reveal>
      </div>
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
        {services.items.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.1} className="card flex flex-col gap-4 rounded-xl p-4 md:p-4">
            <span className="flex items-center gap-1.5 self-start px-1 pt-1 text-sm tracking-normal text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              {s.tag}
            </span>
            <h3 className={cn(h6, "px-1")}>{s.title}</h3>
            <p className="px-1 text-base text-muted">{s.text}</p>
            <div className="mt-auto h-56 overflow-hidden rounded-lg border border-line bg-surface-2">
              <Illustration art={s.art} />
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
