import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { Nav } from "@/components/nav";
import { Container, h1, Pill } from "@/components/primitives";
import { Reveal } from "@/components/reveal";
import { Channels, Socials } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { contact } from "@/content/home";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Contact — ${site.name}`,
  description: contact.pageText,
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="overflow-x-clip">
        <section className="relative isolate pt-36 pb-16 md:pt-44 lg:pb-20">
          {/* Soft top spotlight, same as the home hero. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(45%_60%_at_50%_0%,color-mix(in_oklab,var(--color-accent)_14%,transparent),transparent_70%)]"
          />
          <Container>
            <Reveal className="mx-auto flex max-w-[720px] flex-col items-center text-center">
              <Pill>{contact.pill}</Pill>
              <h1 className={cn(h1, "mt-4 text-balance")}>{contact.pageTitle}</h1>
              <p className="mt-5 max-w-[540px] text-muted">{contact.pageText}</p>
            </Reveal>

            <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-[5fr_7fr] lg:gap-8">
              <Reveal delay={0.1} className="flex flex-col gap-6">
                <Channels />
                <div className="card glow-red flex flex-1 flex-col justify-between gap-6 rounded-2xl p-6">
                  <div>
                    <p className="font-display text-2xl/tight font-medium tracking-[-0.03em]">{contact.title}</p>
                    <p className="mt-3 text-base tracking-normal text-muted">{site.title}</p>
                  </div>
                  <Socials />
                </div>
              </Reveal>
              <Reveal delay={0.2} className="card rounded-3xl p-6 md:p-10">
                <ContactForm />
              </Reveal>
            </div>
          </Container>
        </section>
        <Faq />
      </main>
      <Footer />
    </>
  );
}
