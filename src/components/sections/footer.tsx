import Link from "next/link";

import { bookCall, footer } from "@/content/home";
import { site } from "@/content/site";
import { Button, Container } from "../primitives";
import { Reveal } from "../reveal";
import { Socials } from "./contact";

const colTitle = "text-sm tracking-normal text-muted";
const link = "text-base tracking-normal transition-colors hover:text-accent";

// Structure + style from cliplabstudio.framer.ai's footer: pitch + CTA + round socials on the left,
// link columns on the right, a divider with copyright, then a giant fading wordmark cut off by the page edge.
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-fg)_4%,transparent),color-mix(in_oklab,var(--color-accent)_4%,transparent))]">
      <Container className="pt-20 lg:pt-[100px]">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <Reveal className="max-w-[380px]">
            <h2 className="font-display text-[28px]/[1.2] font-medium tracking-[-0.02em] md:text-[32px]/[1.2]">{footer.title}</h2>
            <p className="mt-4 text-base/[1.4] tracking-normal text-muted">{footer.text}</p>
            <Button href={bookCall.href} className="mt-6">
              {bookCall.label}
            </Button>
            <div className="mt-6">
              <Socials />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-2 gap-10 sm:gap-x-24 lg:gap-x-[clamp(6rem,16vw,15rem)]">
            {[
              { title: footer.navTitle, links: footer.nav },
              { title: footer.contactTitle, links: footer.contact },
            ].map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className={colTitle}>{col.title}</p>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.href.startsWith("/") ? (
                        <Link href={l.href} className={link}>
                          {l.label}
                        </Link>
                      ) : (
                        <a
                          href={l.href}
                          {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                          className={link}
                        >
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </Reveal>
        </div>
      </Container>

      <div className="mt-16 border-t border-line lg:mt-20">
        <Container className="flex flex-col gap-2 py-6 text-sm tracking-[0.02em] text-muted md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>{site.location}</p>
        </Container>
      </div>

      {/* Giant wordmark: stretched to the container width, fading out and cut off by the bottom edge. */}
      <div aria-hidden className="select-none">
        <Container className="-mb-[6%]">
          <svg viewBox="0 0 1320 300" className="block w-full">
            <defs>
              <linearGradient id="wordmark-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.1" stopColor="var(--color-fg)" stopOpacity="0.95" />
                <stop offset="0.85" stopColor="var(--color-fg)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="292"
              textLength="1320"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#wordmark-fade)"
              className="font-display text-[330px] font-bold tracking-[-0.04em]"
            >
              {footer.wordmark}
            </text>
          </svg>
        </Container>
      </div>
    </footer>
  );
}
