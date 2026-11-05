import { about, community, work, yt } from "@/content/home";
import { site } from "@/content/site";
import { videos, type VideoId } from "@/content/videos";

/** Seconds → ISO 8601 duration (e.g. 217 → "PT3M37S"). */
const isoDuration = (s: number) => `PT${Math.floor(s / 3600) ? `${Math.floor(s / 3600)}H` : ""}${Math.floor((s % 3600) / 60)}M${s % 60}S`;

function videoObject(id: VideoId, description: string) {
  const v = videos[id];
  const watch = "vertical" in v ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`;
  return {
    "@type": "VideoObject",
    "@id": watch,
    name: v.title,
    description,
    thumbnailUrl: [yt(id), `https://i.ytimg.com/vi/${id}/hqdefault.jpg`],
    uploadDate: v.uploadDate,
    duration: isoDuration(v.seconds),
    embedUrl: `https://www.youtube.com/embed/${id}`,
    url: watch,
    author: { "@type": "Organization", name: v.channel, url: v.channelUrl },
  };
}

/** Homepage JSON-LD: Saif as a Person, plus a VideoObject for every embedded video (deduplicated). */
export function homeJsonLd() {
  const entries = new Map<string, ReturnType<typeof videoObject>>();
  const add = (id: VideoId, description: string) => entries.has(id) || entries.set(id, videoObject(id, description));

  add(about.intro.video, `Introduction video by ${site.name}, ${site.title}.`);
  for (const w of work.items) add(w.video, `Video edited by ${site.name} for ${w.client}.`);
  for (const p of community.podcasts) add(p.video, `Podcast episode on ${p.show} featuring ${site.name}.`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: site.name,
        jobTitle: site.title,
        email: `mailto:${site.contact.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Jashore", addressRegion: "Khulna", addressCountry: "BD" },
        sameAs: site.socials.map((s) => s.href),
        knowsAbout: site.services.map((s) => s.title),
      },
      ...entries.values(),
    ],
  };
}

/** Serialises JSON-LD for a <script> tag, escaping `<` as the Next.js JSON-LD guide recommends. */
export const jsonLdHtml = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
