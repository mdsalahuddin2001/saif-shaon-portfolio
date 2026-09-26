import { ArrowUpRight, Compass, Film, Mail, MessageCircle, MonitorPlay, Smartphone, Sparkles } from "lucide-react";

import { SiteHeader } from "@/components/site/site-header";
import { VideoCard } from "@/components/site/video-card";
import { allWork, external, youtubeUrl } from "@/components/site/data";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

// Navy + electric-blue glow in dark, cool off-white in light. Colours are theme
// tokens from globals.css; font (Sora) is set in layout.tsx.
const serviceIcons = [Film, Smartphone, MonitorPlay, Sparkles, Compass];

const glass =
  "rounded-2xl border border-border bg-gradient-to-b from-card to-card/40 shadow-sm shadow-black/[0.03] backdrop-blur";
const pill =
  "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground";
const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-medium text-white shadow-[0_0_32px_var(--brand-glow)] transition-colors hover:bg-brand-hover";
const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 font-medium transition-colors hover:bg-accent";

function Heading({ tag, title, align = "center" }: { tag: string; title: string; align?: "center" | "left" }) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" ? "items-center text-center" : "items-start")}>
      <span className={pill}>{tag}</span>
      <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-svh overflow-x-clip bg-background text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[60rem] bg-[radial-gradient(50%_45%_at_50%_0%,var(--glow),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[50rem] bg-[linear-gradient(to_right,var(--glow),transparent_12rem,transparent_calc(100%-12rem),var(--glow))] opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <SiteHeader />

      <main>
        {/* Hero */}
        <section id="top" className="relative mx-auto flex max-w-6xl flex-col items-center px-5 pt-20 text-center sm:px-8 sm:pt-28">
          <span className={pill}>
            <span className="size-1.5 rounded-full bg-brand shadow-[0_0_8px_var(--brand)]" /> {site.location}
          </span>
          <h1 className="mt-7 max-w-4xl text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.05] font-semibold tracking-tight text-balance">
            {site.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">{site.intro.summary}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#work" className={btnPrimary}>
              View Work
            </a>
            <a href="#contact" className={btnSecondary}>
              Get in Touch
            </a>
          </div>

          <div className="relative mt-16 w-full max-w-5xl">
            <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-glow blur-3xl" />
            <div className="relative rounded-[1.6rem] border border-border bg-card p-2 shadow-xl shadow-black/5">
              <VideoCard
                video={site.work[0]}
                label={site.work[0].client}
                priority
                showTitle={false}
                sizes="(min-width: 1024px) 64rem, 100vw"
                frameClassName="rounded-[1.2rem] ring-0"
              />
            </div>
          </div>
        </section>

        {/* Clients */}
        <section aria-label="Clients" className="relative mx-auto max-w-6xl px-5 py-20 text-center sm:px-8">
          <p className="text-sm text-muted-foreground">Trusted by creators, educators and brands</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-3">
            {site.clients.map((c) => (
              <li key={c.name} className={cn("text-lg font-medium", c.highlight ? "text-brand" : "text-muted-foreground")}>
                {c.name}
              </li>
            ))}
          </ul>
        </section>

        {/* About + stats */}
        <section id="about" className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_2fr]">
          <Heading tag="About" title="Who I Am" align="left" />
          <div>
            <p className="text-2xl leading-snug text-pretty sm:text-3xl">{site.bio[0]}</p>
            <p className="mt-6 text-pretty text-muted-foreground">{site.intro.approach}</p>
            <dl className="mt-12 grid grid-cols-3 gap-4 sm:gap-6">
              {site.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse border-t border-border pt-4">
                  <dt className="mt-2 text-sm text-muted-foreground">{s.label}</dt>
                  <dd className="text-3xl font-semibold tracking-tight sm:text-5xl">
                    {s.value}
                    {s.suffix && <span className="ml-1 text-sm font-medium text-muted-foreground sm:ml-1.5 sm:text-lg">{s.suffix}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Heading tag="Services" title="What I do" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.services.map((s, i) => {
              const Icon = serviceIcons[i];
              return (
                <article key={s.title} className={cn(glass, "flex min-h-44 flex-col justify-end p-6 sm:min-h-56")}>
                  <Icon className="size-7 text-brand" strokeWidth={1.5} />
                  <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-pretty text-muted-foreground">{s.description}</p>
                </article>
              );
            })}
            <article className="flex min-h-56 flex-col justify-end rounded-2xl border border-brand/30 bg-brand/10 p-6">
              <h3 className="text-sm text-muted-foreground">Tools</h3>
              <ul className="mt-3 flex flex-col gap-2 text-lg font-medium">
                {site.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Heading tag="Portfolio" title="Selected Work" />
          <div className="mt-14 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {allWork.map(({ video, label }) => (
              <VideoCard key={video.id} video={video} label={label} frameClassName="rounded-xl" />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <a href={youtubeUrl} {...external} className={cn(btnSecondary, "px-5 py-3 text-sm")}>
              More on YouTube <ArrowUpRight className="size-4" />
            </a>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className={cn(glass, "relative overflow-hidden px-6 py-16 text-center sm:py-20")}>
            <div aria-hidden className="absolute inset-x-0 -top-24 mx-auto h-48 w-2/3 rounded-full bg-glow blur-3xl" />
            <h2 className="relative mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{site.cta}</h2>
            <div className="relative mt-10 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${site.contact.email}`} className={btnPrimary}>
                <Mail className="size-4" /> {site.contact.email}
              </a>
              <a href={site.contact.whatsappLink} {...external} className={btnSecondary}>
                <MessageCircle className="size-4" /> WhatsApp {site.contact.whatsappDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5 pt-4 pb-10 text-sm text-muted-foreground sm:px-8">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <ul className="flex gap-6">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} {...external} className="transition-colors hover:text-foreground">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
