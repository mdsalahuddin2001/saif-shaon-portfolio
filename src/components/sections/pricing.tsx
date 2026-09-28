import { Reveal } from "@/components/reveal";
import { Button, Icon, Section, SectionHead } from "@/components/primitives";
import { pricing } from "@/content/home";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <Section id="pricing">
      <SectionHead align="center" pill={pricing.pill} title={pricing.title} text={pricing.text} />
      <div className="mx-auto mt-10 flex max-w-[930px] flex-col gap-2.5 md:flex-row lg:mt-[52px]">
        {pricing.plans.map((plan, i) => (
          <Reveal
            key={plan.name}
            delay={i * 0.1}
            className={cn("flex-1 rounded-[15px] p-2.5", plan.pro ? "shadow-[inset_0_0_0_1px_var(--color-blue)]" : "shadow-[inset_0_0_0_1px_var(--color-line)]")}
          >
            <div className="surface relative overflow-hidden rounded-[7px] px-6 py-8 shadow-none">
              <span
                className={cn(
                  "inline-flex rounded-md px-2 py-1 text-sm/[22.4px] font-semibold md:text-base/[25.6px]",
                  plan.pro ? "bg-lime text-bg" : "bg-glass shadow-[inset_0_0_0_1px_var(--color-line)]",
                )}
              >
                {plan.name}
              </span>
              <h3 className="mt-6 text-2xl/[1.2] font-medium tracking-[-0.02em] lg:text-[32px]">{plan.price}</h3>
              <Button href={pricing.cta.href} variant={plan.pro ? "primary" : "secondary"} className="mt-6 w-full">
                {pricing.cta.label}
              </Button>
              <ul className="mt-8 flex flex-col gap-4">
                {plan.features.map((f) => (
                  <li key={f.label} className={cn("flex items-center gap-2 text-sm/[1.4] lg:text-base/[1.4]", !f.on && "text-dim")}>
                    <span className={cn("flex size-[22px] items-center justify-center rounded-full", f.on ? "bg-blue" : "bg-dim")}>
                      <Icon id="i-check" color={f.on ? "#fafafa" : "rgb(255 255 255 / 30%)"} stroke={2} className="size-[18px]" />
                    </span>
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>
              <div aria-hidden className="glow-blue pointer-events-none absolute inset-x-[5px] bottom-0 h-12 rounded-full opacity-[0.23] mix-blend-lighten blur-[51px]" />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
