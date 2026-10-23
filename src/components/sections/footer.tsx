"use client";

import { useState, type FormEvent } from "react";

import { cta, footer, nav } from "@/content/home";
import { site } from "@/content/site";
import { Container, h2, Logo, SocialIcon } from "../primitives";
import { Reveal } from "../reveal";

const colTitle = "text-lg";
const link = "text-lg transition-colors hover:text-accent";

// Clean variant of the template's CTA + footer: flat surfaces, no background image or gradient blobs.
export function Footer() {
  const [sent, setSent] = useState(false);
  // No form backend yet: open the visitor's mail app addressed to Saif.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const from = new FormData(e.currentTarget).get("email");
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(`Reply to: ${from}`)}`;
    setSent(true);
  };

  return (
    <footer id="contact">
      <section className="py-16">
        <Container>
          <Reveal className="card flex flex-col items-center rounded-2xl px-5 py-16 text-center md:py-24">
            <h2 className={`${h2} max-w-[500px] text-balance`}>{cta.title}</h2>
            <p className="mt-6 max-w-[480px]">{cta.text}</p>
            <form onSubmit={onSubmit} className="mt-6 flex w-full max-w-[500px] flex-col gap-4 sm:flex-row">
              <label htmlFor="cta-email" className="sr-only">
                Email
              </label>
              <input
                id="cta-email"
                name="email"
                type="email"
                required
                placeholder="Your Email Address"
                className="h-12 min-w-0 flex-1 rounded-lg border border-line-strong bg-transparent px-3 text-base tracking-normal placeholder:text-muted focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                className="h-12 rounded-lg border border-accent bg-accent px-6 text-base font-medium tracking-normal text-white transition-colors hover:bg-white hover:text-accent"
              >
                Submit
              </button>
            </form>
            <p aria-live="polite" className="mt-4 text-base tracking-normal text-muted">
              {sent ? "Thank you! Your mail app should open now." : "We'll only use your email to reply to you."}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-line py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_auto_auto_auto] lg:gap-x-[clamp(4rem,9vw,8rem)]">
            <div className="flex flex-col gap-10 lg:gap-24">
              <Logo name={nav.brand} showName />
              <dl className="flex flex-col gap-6 text-lg">
                <div>
                  <dt className="text-muted">Email</dt>
                  <dd>
                    <a href={`mailto:${site.contact.email}`} className={link}>
                      {site.contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">WhatsApp</dt>
                  <dd>
                    <a href={site.contact.whatsappLink} className={link}>
                      {site.contact.whatsappDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:contents">
              {[
                { title: footer.navTitle, links: footer.nav },
                { title: footer.moreTitle, links: footer.more },
              ].map((col) => (
                <nav key={col.title} aria-label={col.title}>
                  <p className={colTitle}>{col.title}</p>
                  <ul className="mt-8 flex flex-col gap-4">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a href={l.href} className={link}>
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
              <div>
                <p className={colTitle}>{footer.followTitle}</p>
                <ul className="mt-8 flex flex-col gap-4">
                  {site.socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noreferrer" className={`${link} flex items-center gap-3`}>
                        <SocialIcon label={s.label} />
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-base tracking-normal text-muted md:flex-row md:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p>{site.location}</p>
          </div>
        </Container>
      </section>
    </footer>
  );
}
