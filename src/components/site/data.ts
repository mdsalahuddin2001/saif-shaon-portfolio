import { site } from "@/content/site";

export const allWork = [
  ...site.work.map((video) => ({ video, kind: "Client Work" as const, label: video.client ?? "Client" })),
  ...site.tutorials.map((video) => ({ video, kind: "Tutorial" as const, label: "Tutorial" })),
];

export const youtubeUrl = site.socials.find((s) => s.label === "YouTube")!.href;

export const external = { target: "_blank", rel: "noopener noreferrer" } as const;
