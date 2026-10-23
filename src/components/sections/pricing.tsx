import { Check } from "lucide-react";

import { pricing } from "@/content/home";
import { cn } from "@/lib/utils";
import { Button, Section, SectionHead } from "../primitives";
import { Reveal } from "../reveal";

export function Pricing() {
  return (
    <Section id="pricing">
      <SectionHead pill={pricing.pill} title={pricing.title} />
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
        {pricing.plans.map((p, i) => (
          <Reveal
            as="li"
            key={p.name}
            delay={i * 0.1}
            className={cn("card flex flex-col rounded-2xl p-8 lg:px-[52px] lg:py-8", p.featured && "glow-red border-accent-line")}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm tracking-normal">{p.name}</p>
                <p className="mt-2 text-base tracking-normal text-muted">{p.tagline}</p>
              </div>
              {p.featured && <span className="rounded-full bg-surface-2 px-4 py-2 text-base tracking-normal">Popular</span>}
            </div>
            <p className="mt-6">
              <span className="font-display text-4xl font-medium tracking-[-0.05em]">{p.price}</span>
              <span className="text-sm tracking-normal">/mo</span>
            </p>
            <ul className="mt-6 flex flex-col gap-3.5">
              {pricing.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-base tracking-normal">
                  <Check className="size-4 shrink-0 text-accent" strokeWidth={2.5} />
                  {f}
                </li>
              ))}
            </ul>
            <Button href={pricing.cta.href} variant={p.featured ? "invert" : "ghost"} className="mt-10 w-full">
              {pricing.cta.label}
            </Button>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
