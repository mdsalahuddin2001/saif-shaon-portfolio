import { ArrowLeft, Check, Clapperboard, MessageCircle, Radio } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ReadMore, ShareButton } from "@/components/masterclass";
import { Nav } from "@/components/nav";
import { Button, Container, Pill } from "@/components/primitives";
import { Reveal } from "@/components/reveal";
import { Footer } from "@/components/sections/footer";
import { masterclass as mc } from "@/content/masterclass";
import { site } from "@/content/site";
import { jsonLdHtml } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

const description = `${mc.intro[0]} ${mc.intro[1]}`;

export const metadata: Metadata = {
  title: `${mc.title} — ${site.name}`,
  description,
  openGraph: {
    type: "website",
    title: mc.title,
    description,
    images: [{ url: mc.poster ?? "/media/saif-portrait.png", alt: mc.title }],
  },
};

// Course structured data (price from the client's content; no schedule was supplied, so none is claimed).
const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: mc.title,
  description,
  inLanguage: "bn",
  provider: { "@type": "Person", name: site.name, jobTitle: site.title },
  teaches: mc.modules.map((m) => m.title),
  offers: { "@type": "Offer", price: mc.fee.price, priceCurrency: mc.fee.currency, category: "Paid", url: mc.enroll.href },
  hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", instructor: { "@type": "Person", name: site.name } },
};

const blockHeading = "font-display text-xl/tight font-semibold tracking-[-0.02em] md:text-2xl/tight";

function List({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-2.5", className)}>
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-base/[1.6] tracking-normal">
          <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.5} />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Wide poster slot. Until the client's Session 02 poster is set, a typographic stand-in fills it (placeholder). */
function Poster() {
  if (mc.poster)
    return (
      <div className="relative aspect-[1280/470] overflow-hidden rounded-2xl bg-surface-2 max-md:aspect-[4/3]">
        {/* Blurred copy stretches the poster to full width, as on the reference. */}
        <Image src={mc.poster} alt="" fill aria-hidden sizes="100vw" className="scale-110 object-cover opacity-70 blur-2xl" />
        <Image src={mc.poster} alt={mc.title} fill priority sizes="(min-width: 1440px) 1360px, 100vw" className="object-contain" />
      </div>
    );
  return (
    <div className="card glow-red relative flex aspect-[1280/470] flex-col items-center justify-center overflow-hidden rounded-2xl px-6 text-center max-md:aspect-[4/3]">
      <Pill>{mc.session}</Pill>
      <p className="mt-4 font-poster text-[clamp(40px,7vw,96px)]/none uppercase">Live Editing Masterclass</p>
      <p className="mt-3 text-muted">{site.name}</p>
    </div>
  );
}

function EnrollCard() {
  return (
    <div className="card rounded-2xl p-6">
      <Pill className="text-sm">
        <Radio className="mr-1.5 size-4 text-accent" />
        Live class
      </Pill>
      <p className="mt-5 text-sm tracking-normal text-muted">{mc.fee.heading}</p>
      <p className="mt-1 flex items-baseline gap-3">
        <span className="font-display text-4xl font-semibold tracking-[-0.03em]">{mc.fee.amount}</span>
        <span className="text-base text-muted">{mc.fee.classes}</span>
      </p>
      <Button href={mc.enroll.href} className="mt-6 w-full">
        <MessageCircle className="size-5" />
        {mc.enroll.label}
      </Button>
      <div className="mt-6 rounded-xl bg-invert p-5 text-invert-fg">
        <p className="font-display text-lg font-semibold">{mc.help.title}</p>
        <p className="mt-1.5 text-sm/[1.5] tracking-normal opacity-80">{mc.help.text}</p>
        <Link
          href={mc.help.cta.href}
          className="mt-4 inline-flex rounded-lg bg-invert-fg px-4 py-2 text-sm font-medium tracking-normal text-invert transition-opacity hover:opacity-90"
        >
          {mc.help.cta.label}
        </Link>
      </div>
    </div>
  );
}

// Layout follows starconnect.com/webinar/17: back link, wide poster, title + host, collapsible description,
// "Good to know" cards, and a sticky enrolment card (a fixed bottom bar on phones).
export default function MasterclassPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(courseJsonLd) }} />
      <Nav />
      <main className="overflow-x-clip">
        <Container className="pt-32 md:pt-36">
          <Link href="/" className="inline-flex items-center gap-2 text-lg font-medium transition-colors hover:text-accent">
            <ArrowLeft className="size-5" />
            Back
          </Link>
          <Reveal className="mt-5">
            <Poster />
          </Reveal>
          <div className="mt-5 flex justify-end">
            <ShareButton title={mc.title} />
          </div>

          <div className="mt-4 grid gap-10 pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-12">
            <div className="min-w-0">
              <Reveal>
                <h1 className="font-display text-[28px]/[1.2] font-semibold tracking-[-0.03em] text-balance md:text-4xl/[1.2]">
                  {/* Text stays verbatim; the "||" is styled so it doesn't read as a Roman "II" in Manrope. */}
                  {mc.title.split(" || ").map((part, i) => (
                    <span key={i}>
                      {i > 0 && (
                        <>
                          {" "}
                          <span className="font-sans font-light tracking-[0.2em] text-accent">||</span>{" "}
                        </>
                      )}
                      {part}
                    </span>
                  ))}
                </h1>
                <div className="mt-6 flex items-center gap-3">
                  <span className="relative size-12 overflow-hidden rounded-full border-2 border-accent-line bg-surface-2">
                    <Image src="/media/saif-portrait.png" alt="" fill sizes="48px" className="object-cover object-top" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-base">
                      By <span className="font-semibold">{site.name}</span>{" "}
                      <span role="img" aria-label="Bangladesh">
                        🇧🇩
                      </span>
                    </span>
                    <span className="text-sm tracking-normal text-muted">Video Editor</span>
                  </span>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2 text-sm tracking-normal">
                  {[
                    { icon: Radio, text: "Live class" },
                    { icon: Clapperboard, text: mc.fee.classes },
                    { icon: Check, text: "Premiere Pro + After Effects" },
                  ].map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2">
                      <Icon className="size-4 text-muted" />
                      {text}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <hr className="my-10 border-line" />

              <Reveal as="div">
                <h2 className={blockHeading}>Description</h2>
                <div className="mt-5">
                  <ReadMore>
                    <div className="flex flex-col gap-10">
                      <div className="flex flex-col gap-4 text-base/[1.7] tracking-normal md:text-lg/[1.7]">
                        {mc.intro.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>

                      <section>
                        <h3 className={blockHeading}>{mc.fee.heading}</h3>
                        <p className="mt-3 text-lg">
                          <strong className="font-semibold">{mc.fee.amount}</strong> || {mc.fee.classes}
                        </p>
                      </section>

                      <section>
                        <h3 className={blockHeading}>{mc.modulesHeading}</h3>
                        <ol className="mt-5 grid gap-4 sm:grid-cols-2">
                          {mc.modules.map((m, i) => (
                            <li key={m.title} className="card rounded-xl p-5">
                              <p className="flex items-center gap-3">
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent font-display text-sm font-bold text-white">
                                  {i + 1}
                                </span>
                                <span className="font-display text-lg/tight font-semibold">{m.title}</span>
                              </p>
                              <List items={m.topics} className="mt-4" />
                            </li>
                          ))}
                        </ol>
                      </section>

                      <section>
                        <h3 className={blockHeading}>{mc.audience.heading}</h3>
                        <List items={mc.audience.items} className="mt-4" />
                      </section>

                      <section>
                        <h3 className={blockHeading}>{mc.outcomes.heading}</h3>
                        <List items={mc.outcomes.items} className="mt-4" />
                      </section>
                    </div>
                  </ReadMore>
                </div>
              </Reveal>

              <hr className="my-10 border-line" />

              <Reveal>
                <h2 className={blockHeading}>Good to know</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[mc.format, mc.software].map((b) => (
                    <section key={b.heading} className="card rounded-xl p-5">
                      <h3 className="font-display text-lg font-semibold">{b.heading}</h3>
                      <List items={b.items} className="mt-4" />
                    </section>
                  ))}
                </div>
              </Reveal>
            </div>

            <aside aria-label="Enrol" className="max-lg:hidden">
              <div className="sticky top-28">
                <EnrollCard />
                <p className="mt-5 text-center text-base text-muted">
                  Questions?{" "}
                  <Link href="/contact" className="text-fg underline underline-offset-4 hover:text-accent">
                    Contact {site.name}
                  </Link>
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </main>

      {/* Phones/tablet: the enrol card becomes a fixed bottom bar. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/90 px-5 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-[720px] items-center justify-between gap-4">
          <p className="leading-tight">
            <span className="block font-display text-xl font-semibold">{mc.fee.amount}</span>
            <span className="text-sm tracking-normal text-muted">{mc.fee.classes}</span>
          </p>
          <Button href={mc.enroll.href} className="px-5">
            <MessageCircle className="size-5" />
            Enroll
          </Button>
        </div>
      </div>
      <Footer />
      {/* Keeps the end of the footer clear of the fixed bottom bar on phones/tablet. */}
      <div aria-hidden className="h-20 lg:hidden" />
    </>
  );
}
