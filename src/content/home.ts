// Homepage content. Layout mirrors https://cinevo-x.webflow.io/ (chosen 2026-10-23).
// `placeholder` marks copy taken from the Cinevo-X template or stand-in media — replace before launch.
// Everything pulled from `site` (contact, socials, clients, YouTube IDs, project types) is Saif's real data.
import { site } from "./site";

export const placeholder = true;

/** YouTube thumbnail for a video ID. */
export const yt = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`; // 16:9, no letterbox bars (hqdefault has them)

const [w1, w2] = site.work.map((v) => v.id);
// Tutorials 2 + 4 have pillarbox bars baked into their thumbnails, so placeholders skip them.
const [t1, , t3] = site.tutorials.map((v) => v.id);

export const bookCall = { label: "Book a call", href: site.contact.whatsappLink };

export const nav = {
  brand: site.name,
  links: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Pricing", href: "#pricing" },
    { label: "Podcast", href: "#community" },
    { label: "Blog", href: "#insights" },
  ],
};

export const hero = {
  pill: "Accepting new clients for Q4", // placeholder
  title: ["We craft stories", "frame by frame"], // placeholder
  summary:
    "Premium video editing for visionaries. We turn raw footage into cinematic narratives that capture attention and drive action.", // placeholder
  secondary: { label: "Services", href: "#services" },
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

export const work = {
  pill: "VIDEO SOLUTIONS",
  title: "Editing That Gets You Real Results", // placeholder
  // Thumbnails are Saif's real YouTube videos; titles/tags are template placeholders.
  items: [
    { title: "We Elevate, Not Just Edit", tags: ["69% Reduction in CPR", "Color Correction"], client: site.clients[2].name, video: w1 },
    { title: "Viral Reels Campaign", tags: ["Short Form", "Reels", "Launch"], client: site.clients[0].name, video: w2 },
    { title: "Corporate Brand Film", tags: ["Corporate", "BrandStory", "PaidAds"], client: site.clients[1].name, video: t1 },
    { title: "We Elevate, Not Just Edit", tags: ["69% Reduction in CPR", "Color Correction"], client: site.clients[3].name, video: t3 },
    { title: "Corporate Brand Film", tags: ["69% Reduction in CPR", "Color Correction"], client: site.clients[4].name, video: w1 },
    { title: "We Elevate, Not Just Edit", tags: ["69% Reduction in CPR", "Color Correction"], client: site.clients[5].name, video: w2 },
  ],
};

export const how = {
  pill: "HOW IT WORKS",
  title: "Try our simple 3-step plan to elevate your business", // placeholder
  steps: [
    {
      icon: "idea",
      title: "Discovery & Strategy",
      text: "We understand your goals, audience, and platform requirements to craft a clear editing strategy before we begin.",
    },
    {
      icon: "edit",
      title: "Editing & Storytelling",
      text: "Our editors transform your raw footage into a compelling narrative using clean cuts, smooth transitions, and dynamic pacing.",
    },
    {
      icon: "polish",
      title: "Optimization & Enhancement",
      text: "We enhance visuals with color grading, sound design, motion graphics, and retention-focused adjustments.",
    },
  ] as const, // placeholder
  stat: { value: "48h", label: "Avg Turnaround" }, // placeholder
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

export const testimonials = {
  pill: "SUCCESS STORIES",
  title: "Results That Speak Through Our Clients",
  items: [
    {
      quote:
        "Before partnering with them, our videos were decent but inconsistent in retention. Their editing strategy, pacing adjustments, and storytelling structure made a huge difference. Within 3 months, our average watch time increased by over 40%, and we started gaining subscribers much faster.",
      name: "Sarah M.",
      role: "Operations Lead",
    },
    {
      quote:
        "Our videos were okay before, but nothing special in terms of keeping people hooked. After working with them, everything changed—the pacing, the storytelling, all of it. In just 3 months, watch time jumped 40%+, and subscribers started coming in way faster.",
      name: "Arafat Khan",
      role: "Founder, CreatorBoost",
    },
    {
      quote:
        "We knew our content had potential, but it wasn't connecting the way we wanted. Their team completely reshaped how we tell stories. The result? A 40% boost in watch time and a noticeable surge in subscribers in just three months.",
      name: "Tanvir Hasan",
      role: "Creative Director",
    },
    {
      quote:
        "Initially, our content struggled with retention consistency. Their optimization of editing flow, pacing, and narrative structure led to measurable improvements—over 40% increase in average watch time within three months, alongside a sharp rise in subscriber acquisition.",
      name: "Nusrat Jahan",
      role: "Growth Strategist",
    },
  ], // placeholder
};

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
  podcasts: [
    { title: "Podcast episode title", show: "Show name", video: t3 },
    { title: "Podcast episode title", show: "Show name", video: t1 },
    { title: "Podcast episode title", show: "Show name", video: w1 },
  ],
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

export const cta = {
  title: "Together, we can create something amazing", // placeholder
  text: "Ready to elevate your brand? We're here to bring your ideas to life and create a digital journey your audience will love.", // placeholder
};

export const footer = {
  navTitle: "Navigation",
  nav: [
    { label: "Home", href: "#top" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Testimonials", href: "#testimonials" },
  ],
  moreTitle: "Additional",
  more: [
    { label: "Pricing", href: "#pricing" },
    { label: "Podcast", href: "#community" },
    { label: "Blog", href: "#insights" },
    { label: "FAQ", href: "#faq" },
  ],
  followTitle: "Follow Us",
};
