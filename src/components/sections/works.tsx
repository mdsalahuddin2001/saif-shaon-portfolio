import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { Button, Section, SectionHead } from "@/components/primitives";
import { works } from "@/content/home";

export function Works() {
  return (
    <Section id="students-works">
      <SectionHead pill={works.pill} title={works.title} text={works.text} action={<Button href="#pricing">Enroll Now for $299</Button>} />
      <Reveal className="mt-10 overflow-hidden lg:mt-[52px]">
        <ul className="flex w-max animate-marquee [--duration:60s] hover:[animation-play-state:paused]">
          {[0, 1].map((dup) =>
            works.items.map((w) => (
              <li
                key={`${dup}-${w.name}`}
                aria-hidden={dup === 1}
                className="relative mr-2.5 h-[410px] w-[300px] shrink-0 overflow-hidden rounded-[10px] md:mr-5 md:h-[451px] lg:h-[550px] lg:w-[366px]"
              >
                <video src={w.video} autoPlay muted loop playsInline preload="metadata" className="size-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 flex h-[74px] items-end lg:h-[77px] bg-[linear-gradient(180deg,transparent_0%,#000_115%)] px-6 pb-6">
                  <span className="flex items-center gap-1">
                    <Image src={w.avatar} alt="" width={30} height={30} className="size-[30px] rounded-full" />
                    <span className="text-sm/[22.4px] font-semibold md:text-base/[25.6px]">{w.name}</span>
                  </span>
                </div>
              </li>
            )),
          )}
        </ul>
      </Reveal>
    </Section>
  );
}
