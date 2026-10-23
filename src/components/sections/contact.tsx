import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";

import { contact } from "@/content/home";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { ContactForm } from "../contact-form";
import { Container, h2, Pill, SocialIcon } from "../primitives";
import { Reveal } from "../reveal";

const icons = { mail: Mail, whatsapp: MessageCircle, pin: MapPin };

/** Direct channels (email / WhatsApp / location) as compact rows. */
export function Channels({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {contact.channels.map((c) => {
        const Icon = icons[c.icon];
        const body = (
          <>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-accent-line bg-accent-soft text-accent">
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm tracking-normal text-muted">{c.label}</span>
              <span className="block truncate text-base tracking-normal">{c.value}</span>
            </span>
            {c.href && (
              <ArrowUpRight className="size-5 shrink-0 text-muted transition-[color,translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
            )}
          </>
        );
        return (
          <li key={c.label}>
            {c.href ? (
              <a
                href={c.href}
                {...(c.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-3 transition-colors hover:border-accent-line"
              >
                {body}
              </a>
            ) : (
              <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-3">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Socials() {
  return (
    <ul className="flex gap-2">
      {site.socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
            className="flex size-10 items-center justify-center rounded-full bg-fg/5 text-fg transition-colors hover:bg-accent hover:text-white"
          >
            <SocialIcon label={s.label} className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}

// Homepage contact section: pitch + direct channels on the left, enquiry form on the right.
export function Contact() {
  return (
    <section id="contact" className="py-16 lg:py-20">
      <Container>
        <Reveal className="card glow-red grid gap-10 overflow-hidden rounded-3xl p-6 md:p-10 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:p-14">
          <div className="flex flex-col">
            <Pill className="self-start">{contact.pill}</Pill>
            <h2 className={cn(h2, "mt-4 text-balance")}>{contact.title}</h2>
            <p className="mt-4 max-w-[420px] text-muted">{contact.text}</p>
            <Channels className="mt-8" />
            <div className="mt-8 lg:mt-auto lg:pt-8">
              <Socials />
            </div>
          </div>
          <ContactForm />
        </Reveal>
      </Container>
    </section>
  );
}
