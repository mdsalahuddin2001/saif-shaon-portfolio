import { Counter, Reveal, SplitText } from "@/components/reveal";
import { Section, body } from "@/components/primitives";
import { about } from "@/content/home";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-6 md:grid-cols-[250px_1fr] md:gap-[60px] lg:grid-cols-[376px_1fr]">
        <Reveal as="h4" className="text-base/[1.3] font-medium tracking-[-0.01em] text-muted md:text-lg/[1.3] lg:text-xl/[1.3]">
          {about.label}
        </Reveal>
        <div>
          <SplitText as="p" lines={[about.text]} className="text-lg/[1.5] font-light md:text-2xl/[1.5] lg:text-[32px]/[1.5]" />
          <div className="mt-9 flex flex-col gap-[60px] md:mt-[100px] md:flex-row md:gap-[30px] lg:justify-between lg:gap-0">
            {about.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1} className="md:w-[190px] lg:w-[255px]">
                <Counter value={s.value} className="border-b border-line pb-4 text-[50px]/[1]" />
                <p className={cn(body, "mt-4 max-w-[200px]")}>{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
