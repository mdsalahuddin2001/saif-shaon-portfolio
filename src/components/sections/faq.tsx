import { AccordionItem } from "@/components/accordion";
import { Reveal, SplitText } from "@/components/reveal";
import { Button, Pill, Section, body, h2 } from "@/components/primitives";
import { faq } from "@/content/home";
import { cn } from "@/lib/utils";

export function Faq() {
  return (
    <Section id="faq" className="bg-bg">
      <div className="grid gap-10 lg:grid-cols-[1fr_755px] lg:gap-[60px]">
        <div className="flex flex-col items-start">
          <Reveal>
            <Pill>{faq.pill}</Pill>
          </Reveal>
          <SplitText lines={faq.title} className={cn(h2, "mt-4 max-w-[450px]")} />
          <Reveal as="p" delay={0.15} className={cn(body, "mt-4 max-w-[400px]")}>
            {faq.text}
          </Reveal>
          <Reveal delay={0.2} className="mt-4">
            <Button href={faq.cta.href}>{faq.cta.label}</Button>
          </Reveal>
        </div>
        <div className="flex flex-col gap-2.5">
          {faq.items.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.05}>
              <AccordionItem header={<span className="block text-sm/[1.4] lg:text-base/[1.4]">{item.q}</span>}>
                <p className={body}>{item.a}</p>
              </AccordionItem>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
