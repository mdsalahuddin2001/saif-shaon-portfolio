import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { Button, Section, SectionHead } from "@/components/primitives";
import { testimonials } from "@/content/home";

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHead
        pill={testimonials.pill}
        title={testimonials.title}
        text={testimonials.text}
        action={<Button href="#pricing">Enroll Now for $299</Button>}
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-[52px] lg:grid-cols-3">
        {testimonials.items.map((t, i) => (
          <Reveal key={t.name} delay={(i % 3) * 0.1} className="group surface relative flex h-[298px] flex-col justify-between overflow-hidden rounded-lg p-6 lg:h-[301px]">
            <div aria-hidden className="glow-blue pointer-events-none absolute -top-4 left-1/2 h-[31px] w-[208px] -translate-x-1/2 rounded-full opacity-0 blur-[51px] transition-opacity duration-500 group-hover:opacity-100" />
            <div className="flex items-start justify-between">
              <div className="rounded-[9px] p-0.5 shadow-[inset_0_0_0_1px_var(--color-line)]">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={72}
                  height={72}
                  className="size-[72px] rounded-lg object-cover shadow-[0_0_10px_#000,0_4px_4px_rgb(0_0_0/25%)]"
                />
              </div>
              <svg width={78} height={67} viewBox="-10 -10 78 67" aria-hidden className="-mt-2.5 -mr-2.5">
                <use href="#i-quote" />
              </svg>
            </div>
            <div>
              <ul className="flex gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, s) => (
                  <li key={s}>
                    <svg viewBox="0 0 256 256" width={18} height={18} aria-hidden className="fill-lime">
                      <path d="M239.2,97.29a16,16,0,0,0-13.81-10.88l-58.11-5-22.69-54.08a16,16,0,0,0-29.18,0L92.72,81.41l-58.11,5a16,16,0,0,0-9.11,28.06l44.09,38.46-13.2,56.76a16,16,0,0,0,23.84,17.34l50.77-30,50.77,30a16,16,0,0,0,23.84-17.34l-13.2-56.76,44.09-38.46A16,16,0,0,0,239.2,97.29Z" />
                    </svg>
                  </li>
                ))}
              </ul>
              <p className="mt-[19px] text-sm/[1.4] lg:text-base/[1.4]">{t.name}</p>
              <p className="mt-4 text-sm/[1.4] text-muted">{t.quote}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
