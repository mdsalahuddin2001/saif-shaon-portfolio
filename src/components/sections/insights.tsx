import Image from "next/image";

import { insights, yt } from "@/content/home";
import { cn } from "@/lib/utils";
import { Section, SectionHead } from "../primitives";
import { Reveal } from "../reveal";

export function Insights() {
  return (
    <Section id="insights">
      <SectionHead pill={insights.pill} title={insights.title} />
      <ul className="mt-12 grid gap-8 md:grid-cols-3 lg:mt-16">
        {insights.posts.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 0.1}>
            <a href={p.href} className="group block">
              <div className="relative aspect-[432/402] overflow-hidden rounded-lg bg-surface-2">
                <Image
                  src={yt(p.image)}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {/* Middle card sits higher, as in the template. */}
              <div className={cn("mt-8 lg:mt-14", i === 1 && "lg:mt-7")}>
                <p className="text-sm tracking-normal">{p.date}</p>
                <h3 className="mt-3 font-sans text-xl/[1.4] font-normal transition-colors group-hover:text-accent">{p.title}</h3>
              </div>
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
