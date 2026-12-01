// Homepage content. Layout mirrors https://cinevo-x.webflow.io/ (chosen 2026-10-23).
// `placeholder` marks copy taken from the Cinevo-X template or stand-in media — replace before launch.
// Everything pulled from `site` (contact, socials, clients, YouTube IDs, project types) is Saif's real data.
import { site } from "./site";
import { videos, type VideoId } from "./videos";

export const placeholder = true;

/** YouTube thumbnail for a video ID. */
export const yt = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`; // 16:9, no letterbox bars (hqdefault has them)

const [w1, w2] = site.work.map((v) => v.id);
// Tutorials 2 + 4 have pillarbox bars baked into their thumbnails, so placeholders skip them.
const [t1, , t3] = site.tutorials.map((v) => v.id);

// Saif's photo (client-supplied 2026-10-23), background removed with macOS Vision subject lifting. Used by the hero and About;
// set to null to fall back to the silhouette. 640px source — swap in a higher-res photo when available.
export const portrait = "/media/saif-portrait.png" as string | null;

export const bookCall = { label: "Book a call", href: site.contact.whatsappLink };

export const nav = {
  brand: site.name,
  links: [
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Podcast", href: "/#community" },
    { label: "Blog", href: "/#insights" },
    { label: "Masterclass", href: "/masterclass" },
    { label: "Contact", href: "/contact" },
  ],
};

// Hero layout from https://volta-sunday.framer.media/ (2026-10-23). Copy and video are Saif's real content.
export const hero = {
  about: "(About)",
  blurb: site.intro.summary,
  label: "Video Editor — 10 years",
  // Client-supplied transparent cut-out (2026-10-23). 532×469 source — swap in a larger one when available.
  photo: "/media/saif-hero.png",
  name: ["SAIF", "SHAON"],
  latest: { label: "Latest work", year: site.work[0].year, title: site.work[0].client ?? "", video: site.work[0].id },
  logosTitle: "You're in good hands:",
  clients: site.clients.map((c) => c.name),
};

export const services = {
  pill: "VIDEO SOLUTIONS",
  title: "Results-Driven Video Editing Services", // placeholder
  action: { label: "View all Services", href: "#pricing" },
  items: [
    {
      tag: "Editor",
      title: "YouTube Video Editing",
      text: "We produce captivating YouTube videos with smooth edits and lively pacing.",
      art: "youtube",
    },
    {
      tag: "High Conversion",
      title: "Ads & Commercial Editing",
      text: "Effective video ads designed for Facebook, Instagram, and YouTube — optimized for performance and ROI.",
      art: "ads",
    },
    {
      tag: "Animation",
      title: "Motion Graphics & Animation",
      text: "Custom motion graphics, animated titles, and visual effects that enhance your brand identity.",
      art: "motion",
    },
  ] as const, // placeholder copy
};

// Video Solutions: Saif's client work from content.txt (2026-11-05), in the client's order.
// Creator names and reach figures are as the client supplied them; titles come from YouTube (see videos.ts).
const creators = [
  { name: "Baap ka Beta", reach: ["1.6M Facebook followers"], videos: ["NwSDxO0_XaQ", "I3KaSmeSxXk", "xQJ2Mdqwsk8", "EyIS8kbRfD4"] },
  { name: "Salman Muqtadir", reach: ["1.7M subscribers", "4.9M followers"], videos: ["BEXOJlnG4iM"] },
  { name: "Ayman Sadiq", reach: ["2.43M subscribers", "6.8M followers"], videos: ["sAR5Ho1YwgQ"] },
  { name: "Munzereen Shahid", reach: ["2.21M subscribers", "4.9M followers"], videos: ["oq9YVV2-IiQ", "5pqj1XjOX0E"] },
  { name: "Neyon & on", reach: ["533K subscribers", "1.8M followers"], videos: ["Uu_aY6ubmHs"] },
  { name: "Nazmul Amin", reach: [], videos: ["bwZjNG7Cf1U"] },
  { name: "2 Cents Podcast", reach: ["700K subscribers"], videos: ["EnP5ux2Hf9k", "EOHw1uKNy4o"] },
] satisfies { name: string; reach: string[]; videos: VideoId[] }[];

export const work = {
  pill: "VIDEO SOLUTIONS",
  title: "Editing That Gets You Real Results", // placeholder
  items: creators.flatMap((c) =>
    c.videos.map((id) => ({ client: c.name, tags: c.reach, title: videos[id].title, video: id })),
  ),
};

// About (replaces "How it works", 2026-10-23). Layout from the client's reference screenshot; all copy is Saif's real data.
export const about = {
  title: "About Me",
  // Saif's introduction Short (content.txt, 2026-11-05) — replaces the portrait card.
  intro: { video: "pQMMC-tJ8oY" as VideoId, title: `${site.name} — Introduction` },
  name: site.name,
  bio: [site.bio[0], site.bio[3]],
  cta: { label: "Get In Touch", href: "/contact" },
  creatorsTitle: ["Creators", "Worked With"],
  creators: site.clients.map((c) => c.name),
  statsTitle: "Numbers That Speak Volumes",
  stats: [
    { value: 2000, suffix: "+", label: "Projects completed" },
    { value: 10, suffix: "+", label: "Years editing experience" },
    { value: 50, suffix: "+", label: "Clients worked with" },
    { value: 5, suffix: "+", label: "Years in the creative industry" },
  ],
};

// Replaces the template's "Meet our team". Placeholder: video IDs are Saif's own uploads until client testimonial links arrive.
export const videoTestimonials = {
  pill: "Testimonials",
  title: "Hear it from our clients",
  cta: { label: "Book a 5-min call", href: site.contact.whatsappLink },
  items: [
    { name: "Sarah M.", role: "Operations Lead", video: t1 },
    { name: "Arafat Khan", role: "Founder, CreatorBoost", video: w1 },
    { name: "Tanvir Hasan", role: "Creative Director", video: w2 },
    { name: "Nusrat Jahan", role: "Growth Strategist", video: t3 },
  ],
};

export const pricing = {
  pill: "Our Workflow",
  title: "Clear, adaptable pricing", // placeholder
  features: ["Unlimited revisions", "Source file access", "Priority scheduling", "Multi-platform delivery"],
  plans: [
    { name: "Basic", tagline: "Dedicated support", price: "$0", featured: false },
    { name: "Pro", tagline: "Dedicated support", price: "$29", featured: true },
    { name: "Business", tagline: "Dedicated support", price: "$99", featured: false },
  ], // placeholder
  cta: { label: "Get Started", href: site.contact.whatsappLink },
};

// Replaces the template's "Success Stories" slider. Layout inspired by clipse.framer.website's feature grid;
// every claim comes from Saif's real data in site.ts (services, approach, tools, consultation).
export const features = {
  pill: "FEATURES",
  title: "Everything your story needs",
  accent: "story",
  summary: "I focus on more than just making a video look good.",
  items: [
    {
      art: "story",
      title: "Story-First Editing",
      text: "I start with the story, audience and purpose behind each project, then build the edit around it.",
      steps: ["Story", "Audience", "Purpose"],
      ring: "10y",
    },
    {
      art: "platforms",
      title: "Every Platform Covered",
      text: "Short-form and long-form edits for YouTube, Reels, Shorts, TikTok and other social platforms.",
      platforms: ["YouTube", "Reels", "Shorts", "TikTok", "Facebook", "Instagram", "Podcasts", "Courses"],
    },
    {
      art: "sound",
      title: "Sound Design",
      text: "Strong pacing and sound design that give every cut its rhythm.",
    },
    {
      art: "tools",
      title: "Pro Toolkit",
      text: `Edited, animated and finished in ${site.tools.join(", ")}.`,
      tools: [
        { label: "Pr", name: "Premiere Pro", color: "#9999ff", level: 0.95 },
        { label: "Ae", name: "After Effects", color: "#d291ff", level: 0.9 },
        { label: "Ps", name: "Photoshop", color: "#31a8ff", level: 0.75 },
      ],
    },
    {
      art: "motion",
      title: "Motion Graphics & VFX",
      text: "Motion graphics, animations and visual effects that make the content more engaging.",
      chips: ["Titles", "Motion", "VFX", "3D"],
    },
    {
      art: "brand",
      title: "Brand Consulting",
      text: "Visual direction, content strategy and brand positioning, so every video doesn't just look better but communicates better.",
    },
  ],
} as const;

// New section (not in the template). All entries are placeholders until real coverage + podcast links arrive.
export const community = {
  pill: "IN THE MEDIA",
  title: "Community Feature and Podcast",
  summary: "Press coverage, community features, and podcast conversations about editing, storytelling, and the creator economy.",
  mediaTitle: "Media coverage",
  posts: [
    { outlet: "Outlet name", title: "Feature headline goes here", date: "2026", href: "#" },
    { outlet: "Outlet name", title: "Community spotlight headline goes here", date: "2026", href: "#" },
    { outlet: "Outlet name", title: "Interview headline goes here", date: "2026", href: "#" },
  ],
  podcastTitle: "Podcast",
  // Podcast appearances (content.txt, 2026-11-05); the first is featured. Titles + shows from YouTube.
  podcasts: (["C765WOwOMU0", "s6zoc4pZmHE", "4DGh4d1CjEk"] satisfies VideoId[]).map((id) => ({
    title: videos[id].title,
    show: videos[id].channel,
    video: id,
  })),
};

export const faq = {
  pill: "NEED HELP?",
  title: "Got Questions? We've Got Answers.",
  items: [
    // Real answer, built from Saif's project types.
    { q: "What types of videos do you edit?", a: `${site.projectTypes.join(", ")}.` },
    {
      q: "Do you offer revisions?",
      a: "Yes, we offer revisions to ensure the final video meets your expectations. The number of revisions depends on the project scope, but we typically include 1–3 rounds of revisions in our standard packages.",
    },
    {
      q: "How long does it take to deliver a video?",
      a: "The delivery timeline varies based on the complexity and length of the project. Short-form content is usually completed within 24 to 72 hours, while more detailed or long-form videos typically take between 3 to 7 days. Faster delivery options are also available if you're working with a tight deadline.",
    },
    {
      q: "How do I send my footage?",
      a: "You can send your footage through cloud storage platforms like Google Drive, Dropbox, or WeTransfer. Simply upload your files and share the download link with us. If needed, we can also guide you on organizing files for a smoother workflow.",
    },
  ], // placeholder (except the first answer)
  help: "Still have questions? We're here to help.",
  support: { label: "Contact Support", href: `mailto:${site.contact.email}` },
};

export const insights = {
  pill: "INSIGHTS",
  title: "Latest Insights & Editing Strategies",
  posts: [
    { date: "March 16, 2026", title: "The Future of Video Editing in 2026", image: t1, href: "#" },
    { date: "March 16, 2026", title: "How to Increase YouTube Retention with Smart Editing", image: w2, href: "#" },
    { date: "March 16, 2026", title: "Why Short-Form Content Dominates Social Media", image: t3, href: "#" },
  ], // placeholder
};

// Contact (homepage section + /contact page). Channels are Saif's real details; the form does not send yet —
// submitting only shows a confirmation (client asked for no delivery for now, 2026-10-23).
export const contact = {
  pill: "CONTACT",
  title: site.cta.replace("Together", "together"),
  text: "Tell me about your project and I'll get back to you with ideas, timelines and next steps.",
  pageTitle: "Let's talk about your next video",
  pageText: "YouTube videos, reels, ads, podcasts or brand films — share a few details and I'll reply personally.",
  projectTypes: site.projectTypes,
  budgets: ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Not sure yet"],
  channels: [
    { label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}`, icon: "mail" },
    { label: "WhatsApp", value: site.contact.whatsappDisplay, href: site.contact.whatsappLink, icon: "whatsapp" },
    { label: "Based in", value: site.location, href: null, icon: "pin" },
  ],
  success: "Thanks! Your message has been received — I'll get back to you soon.",
} as const;

export const footer = {
  title: site.cta.replace("Together", "together"),
  text: site.title,
  navTitle: "Navigation",
  nav: [
    { label: "Home", href: "/#top" },
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Podcast", href: "/#community" },
    { label: "Masterclass", href: "/masterclass" },
  ],
  contactTitle: "Contact",
  contact: [
    { label: "Contact page", href: "/contact" },
    { label: "Email", href: `mailto:${site.contact.email}` },
    { label: "WhatsApp", href: site.contact.whatsappLink },
  ],
  wordmark: site.name.toLowerCase().replace(" ", ""),
};
