import { CircleHelp, MessageSquare } from "lucide-react";

import { bookCall, faq } from "@/content/home";
import { AccordionItem } from "../accordion";
import { Button, Section, SectionHead } from "../primitives";
import { Reveal } from "../reveal";

export function Faq() {
  const half = Math.ceil(faq.items.length / 2);
  const columns = [faq.items.slice(0, half), faq.items.slice(half)];
  return (
    <Section id="faq">
      <SectionHead align="left" pill={faq.pill} title={faq.title} />
      <Reveal className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-20">
        {columns.map((col, c) => (
          <div key={c} className="flex flex-col gap-6">
            {col.map((item) => (
              <AccordionItem key={item.q} question={item.q}>
                {item.a}
              </AccordionItem>
            ))}
          </div>
        ))}
      </Reveal>
      <Reveal className="mt-6 flex flex-col gap-4 rounded-lg border border-line bg-surface p-3 md:flex-row md:items-center">
        <p className="flex flex-1 items-center gap-4 text-base tracking-normal">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2">
            <CircleHelp className="size-5" strokeWidth={1.5} />
          </span>
          {faq.help}
        </p>
        <div className="flex flex-wrap gap-3 md:gap-24">
          <Button href={faq.support.href} variant="ghost">
            <MessageSquare className="size-4" />
            {faq.support.label}
          </Button>
          <Button href={bookCall.href}>{bookCall.label}</Button>
        </div>
      </Reveal>
    </Section>
  );
}
