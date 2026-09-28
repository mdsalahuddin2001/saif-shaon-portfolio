import { Reveal, SplitText } from "@/components/reveal";
import { Socials } from "@/components/socials";
import { Button, body } from "@/components/primitives";
import { footer } from "@/content/home";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer id="contact" className="bg-[linear-gradient(180deg,rgb(255_255_255/5%)_0%,rgb(9_0_189/5%)_100%)] px-5 pt-10 md:px-[30px] md:pt-20 lg:px-5 lg:pt-[100px]">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-10 md:flex-row md:justify-between">
        <div className="flex flex-col items-start">
          <SplitText as="h3" lines={footer.title} className="text-2xl/[1.2] font-medium tracking-[-0.02em] lg:text-[32px]" />
          <Reveal as="p" delay={0.15} className={cn(body, "mt-4 max-w-[300px]")}>
            {footer.text}
          </Reveal>
          <Reveal delay={0.2} className="mt-4">
            <Button href="#pricing">Enroll Now for $299</Button>
          </Reveal>
          <Socials className="mt-6 pl-2" />
        </div>
        <div className="flex gap-16 lg:gap-[170px]">
          {footer.columns.map((col) => (
            <div key={col.title} className="lg:w-[146px]">
              <p className="text-sm/[19.6px] text-muted">{col.title}</p>
              <ul className="mt-2.5 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="block text-sm/[1.4] transition-colors hover:text-muted lg:text-base/[1.4]">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-[1400px] border-t border-line lg:mt-[80px]">
        <div className="flex flex-col gap-2 px-2 py-6 md:flex-row md:items-center md:justify-between lg:px-12">
          <p className="text-sm/[1.3] tracking-[0.02em] text-white/60">{footer.copyright}</p>
          <p className="text-sm/[1.4] text-muted">
            {footer.credit.label}{" "}
            <a href={footer.credit.href} target="_blank" rel="noreferrer" className="text-base text-fg">
              {footer.credit.name}
            </a>
          </p>
        </div>
        {/* Wordmark sized to container width: "cliplab" at 24px Inter Bold is 72.84px wide. */}
        <div
          aria-hidden
          className="mx-auto aspect-[1320/300] max-w-[1320px] overflow-hidden [container-type:inline-size] [mask-image:linear-gradient(0deg,rgb(0_0_0/4%)_0%,#000_80%)] lg:mx-10 xl:mx-auto"
        >
          <p className="text-[32.95cqw]/[0.9] font-bold tracking-[-0.035em] whitespace-nowrap">{footer.wordmark}</p>
        </div>
      </div>
    </footer>
  );
}
