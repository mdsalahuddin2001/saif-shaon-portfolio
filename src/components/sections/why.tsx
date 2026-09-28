import { Reveal } from "@/components/reveal";
import { Button, Icon, Section, SectionHead, body, h3 } from "@/components/primitives";
import { why } from "@/content/home";
import { cn } from "@/lib/utils";

export function Why() {
  return (
    <Section id="why-chose-us">
      <SectionHead pill={why.pill} title={why.title} text={why.text} action={<Button href="#pricing">Enroll Now for $299</Button>} />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-[52px] lg:grid-cols-3">
        {why.cards.map((c, i) => (
          <Reveal
            key={c.title}
            delay={(i % 3) * 0.1}
            className="surface flex h-[301px] flex-col justify-end rounded-lg p-5 md:h-[383px] md:p-6"
          >
            <Icon id={c.icon} color="#007abb" stroke={1.2} fill={0.2} className="size-[60px]" />
            <h3 className={cn(h3, "mt-[42px]")}>{c.title}</h3>
            <p className={cn(body, "mt-4")}>{c.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
