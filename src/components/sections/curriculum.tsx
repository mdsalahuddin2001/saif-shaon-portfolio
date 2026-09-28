import { AccordionItem } from "@/components/accordion";
import { Reveal } from "@/components/reveal";
import { Button, Section, SectionHead, body, h3 } from "@/components/primitives";
import { curriculum } from "@/content/home";
import { cn } from "@/lib/utils";

export function Curriculum() {
  return (
    <Section id="curriculum">
      <SectionHead align="center" pill={curriculum.pill} title={curriculum.title} text={curriculum.text} textWidth="max-w-[400px]" />
      <div className="mt-10 flex flex-col-reverse gap-5 lg:mt-[52px] lg:flex-row lg:items-start lg:gap-[52px]">
        <Reveal className="surface flex flex-col rounded-[10px] px-6 pt-14 pb-9 lg:h-[452px] lg:w-[400px] lg:shrink-0">
          <h3 className="text-2xl/[1.2] font-medium tracking-[-0.02em] lg:text-[32px]">{curriculum.join.title}</h3>
          <p className={cn(body, "mt-6")}>{curriculum.join.text}</p>
          <p className="mt-6 font-script text-xl/[14px] text-lime">{curriculum.join.note}</p>
          <Button href="#pricing" className="mt-[120px] self-start lg:mt-auto">
            Enroll Now for $299
          </Button>
        </Reveal>
        <div className="flex flex-1 flex-col gap-5">
          {curriculum.modules.map((mod, i) => (
            <Reveal key={mod.title} delay={i * 0.05}>
              <AccordionItem
                defaultOpen={i === 0}
                header={
                  <>
                    <span className="flex gap-4 text-sm/[19.6px] text-muted">
                      <span>Module {i + 1}</span>
                      <span>Week {i + 1}</span>
                    </span>
                    <h4 className={cn(h3, "mt-4")}>{mod.title}</h4>
                  </>
                }
              >
                <ol className="flex flex-col gap-3 rounded-xl bg-glass px-6 py-4 text-sm/[1.4] md:text-[15px]/[1.4] lg:text-base/[1.4]">
                  {mod.items.map((item, n) => (
                    <li key={item}>
                      {n + 1}. {item}
                    </li>
                  ))}
                </ol>
              </AccordionItem>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
