import { ArrowUpRight, Mic, Newspaper } from "lucide-react";
import Image from "next/image";

import { community, yt } from "@/content/home";
import { cn } from "@/lib/utils";
import { h6, Section, SectionHead } from "../primitives";
import { Reveal } from "../reveal";
import { VideoTrigger } from "../video-trigger";

function SubHead({ icon: Icon, children }: { icon: typeof Mic; children: string }) {
  return (
    <h3 className={cn(h6, "flex items-center gap-3")}>
      <span className="flex size-10 items-center justify-center rounded-lg border border-accent-line bg-accent-soft text-accent">
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      {children}
    </h3>
  );
}

// New section (not in the template): media coverage posts + YouTube podcast episodes.
export function Community() {
  const [featured, ...rest] = community.podcasts;
  return (
    <Section id="community">
      <SectionHead pill={community.pill} title={community.title}>
        <p className="text-muted">{community.summary}</p>
      </SectionHead>

      <div className="mt-12 lg:mt-16">
        <SubHead icon={Mic}>{community.podcastTitle}</SubHead>
        <div className="mt-6 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Featured episode: caption overlays the image on desktop; below it on smaller screens so the play button stays clear. */}
          <Reveal className="card relative flex flex-col overflow-hidden rounded-2xl lg:col-span-2 lg:row-span-2">
            <VideoTrigger video={featured.video} title={`${featured.title} — ${featured.show}`} className="lg:flex-1">
              <div className="relative aspect-video bg-surface-2 lg:aspect-auto lg:h-full">
                <Image src={yt(featured.video)} alt="" fill sizes="(min-width: 992px) 66vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 max-lg:hidden" />
              </div>
            </VideoTrigger>
            <div className="p-4 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:p-6 lg:text-white">
              <p className="text-sm tracking-normal text-muted lg:text-white/70">{featured.show}</p>
              <h4 className={cn(h6, "mt-1 text-lg lg:text-[28px]")}>{featured.title}</h4>
            </div>
          </Reveal>
          {rest.map((p, i) => (
            <Reveal key={p.video} delay={0.1 + i * 0.1} className="card flex flex-col overflow-hidden rounded-2xl">
              <VideoTrigger video={p.video} title={`${p.title} — ${p.show}`}>
                <div className="relative aspect-video bg-surface-2">
                  <Image src={yt(p.video)} alt="" fill sizes="(min-width: 992px) 33vw, 100vw" className="object-cover" />
                </div>
              </VideoTrigger>
              <div className="p-4">
                <p className="text-sm tracking-normal text-muted">{p.show}</p>
                <h4 className="mt-1 text-lg">{p.title}</h4>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <SubHead icon={Newspaper}>{community.mediaTitle}</SubHead>
        <ul className="mt-6 grid gap-6 md:grid-cols-3 lg:gap-8">
          {community.posts.map((p, i) => (
            <Reveal as="li" key={i} delay={i * 0.1}>
              <a
                href={p.href}
                className="card group flex h-full flex-col gap-10 rounded-2xl p-6 transition-colors hover:border-accent-line"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold tracking-[-0.03em]">{p.outlet}</span>
                  <ArrowUpRight className="size-5 text-muted transition-[color,translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </div>
                <div className="mt-auto">
                  <p className="text-sm tracking-normal text-muted">{p.date}</p>
                  <p className="mt-2 text-xl/snug">{p.title}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
