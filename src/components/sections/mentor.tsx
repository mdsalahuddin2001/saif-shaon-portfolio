import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { Socials } from "@/components/socials";
import { Section, SectionHead, body, h3 } from "@/components/primitives";
import { mentor } from "@/content/home";
import { cn } from "@/lib/utils";

export function Mentor() {
  return (
    <Section className="bg-bg">
      <SectionHead align="center" pill={mentor.pill} title={mentor.title} text={mentor.text} textWidth="max-w-[320px]" />
      <Reveal className="surface relative mx-auto mt-10 max-w-[560px] overflow-hidden rounded-[20px] p-4 lg:mt-[52px]">
        <div className="rounded p-2 shadow-[inset_0_0_0_1px_rgb(255_255_255/5%)]">
          <div className="relative aspect-[512/464] overflow-hidden rounded-[1px]">
            <Image src={mentor.image} alt={mentor.name} fill sizes="512px" className="object-cover" />
          </div>
        </div>
        <div className="pt-8 lg:px-2">
          <h3 className={h3}>{mentor.name}</h3>
          <p className="mt-1 text-sm/[1.4] lg:text-base/[1.4]">{mentor.role}</p>
          <p className={cn(body, "mt-6")}>{mentor.bio}</p>
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-line pt-8 pb-6 lg:px-2">
          <Socials />
          <p className="-rotate-[9deg] font-script text-2xl/[36px] text-lime">{mentor.name}</p>
        </div>
        <div aria-hidden className="pointer-events-none absolute -bottom-3 left-1/2 h-[31px] w-[584px] -translate-x-1/2 rounded-full bg-[rgb(0_121_187/30%)] blur-[50px]" />
      </Reveal>
    </Section>
  );
}
