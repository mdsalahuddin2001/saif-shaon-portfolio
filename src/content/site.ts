// All homepage copy lives here. Source: Saif Shaon's content collection form
// (verbatim) and his YouTube channel (video titles). Sections with no data are
// hidden, so adding content later is a data-only change.

export type Video = {
  id: string;
  title: string;
  client?: string;
  year?: number; // YouTube publish year
};

export type Project = {
  name: string;
  client: string;
  type: string;
  role: string;
};

export const site = {
  name: "Saif Shaon",
  title: "Professional Video Editor, Creative Visualizer and Brand Consultant",
  location: "Jashore, Khulna, Bangladesh",
  cta: "Let's create something cool Together",

  contact: {
    email: "Editor.shaon@gmail.com",
    whatsappDisplay: "+880 1953 66 56 31",
    whatsappLink: "https://wa.me/8801953665631",
  },

  socials: [
    { label: "YouTube", href: "https://www.youtube.com/@saifshaon" },
    { label: "Instagram", href: "https://www.instagram.com/__saif_shaon__/" },
    { label: "Facebook", href: "https://www.facebook.com/SaifZshaon" },
  ],

  stats: [
    { value: "10", suffix: "Years", label: "Editing experience" },
    { value: "2000+", label: "Projects completed" },
    { value: "50+", label: "Clients worked with" },
  ],

  intro: {
    summary:
      "I work primarily in video editing, while also helping creators and brands with visual direction, content presentation, and brand positioning.",
    approach:
      "I focus on more than just making a video look good. I try to understand the story, audience, and purpose behind each project and build the edit around that. My approach combines strong pacing, sound design, motion graphics, VFX, and visual storytelling to make the content more engaging and purposeful.",
  },

  bio: [
    "I'm Saif Shaon, a Video Editor, Creative Visualizer, and Brand Consultant with 10 years of editing experience and 5 years in the creative industry.",
    "I've spent the last decade working with creators, brands, and organizations, shaping everything from YouTube content and podcasts to advertisements, branded films, and social media campaigns.",
    "I see editing as more than just a profession. It's about finding the right rhythm, building emotion, and knowing what to show, what to hold, and what to leave out. I work across editing, sound design, motion graphics, VFX, and visual storytelling to turn ideas into content that connects with its audience.",
    "Today, I work beyond the editing timeline as well, contributing to visual direction, content strategy, and brand positioning. My goal is simple - To make every piece of content not only look better, but communicate better.",
  ],

  // Client work from youtube.com/@saifshaon (titles as published).
  work: [
    {
      id: "uJ9PLIidZPE",
      year: 2024,
      title: "I Edited Videos for 10 Minute School.",
      client: "10 Minutes School",
    },
    {
      id: "bwZjNG7Cf1U",
      year: 2024,
      title: "(Clients Work) Nazmul Amin Video Editing & Motion Graphics Course",
      client: "Nazmul Amin",
    },
  ] satisfies Video[],

  // Tutorials from youtube.com/@saifshaon (titles as published).
  tutorials: [
    {
      id: "oGkFiPD39HI",
      year: 2025,
      title:
        "Video Editing Secrets Reveal - Guide by Saif Shaon || After Effects Tutorial",
    },
    {
      id: "Qqapg4822ZQ",
      year: 2025,
      title:
        "Secrets to 3D Editing - Guide by Saif Shaon || After Effects Tutorial",
    },
    { id: "G5MexEQrAe0", year: 2025, title: "Secrets of Audio Editing | Saif Shaon" },
    { id: "uc6IIZG-jFU", year: 2026, title: "প্রজেক্ট ব্রেকডাউন ও স্টোরিবোর্ডিং কিভাবে করি?" },
  ] satisfies Video[],

  featuredProject: {
    name: "Baap ka beta x GoodWE",
    client: "Baap ka Beta - বাপকা বেটা",
    type: "Social Media Content",
    role: "Video Editor",
  } satisfies Project,

  clients: [
    { name: "Baap ka Beta", highlight: true },
    { name: "Salman Muqtadir" },
    { name: "10 Minutes School" },
    { name: "ATC Android toto Company" },
    { name: "SP Creation" },
    { name: "2 Cents Podcast" },
  ],

  services: [
    {
      title: "Video Editing",
      description: "Short-form and long-form video editing for different platforms.",
    },
    {
      title: "Social Media Video Editing",
      description: "Reels, Shorts, TikTok and other social media content.",
    },
    {
      title: "YouTube Video Editing",
      description: "Professional editing for YouTube creators and personal brands.",
    },
    {
      title: "Motion Graphics",
      description: "Motion graphics, animations and visual effects.",
    },
    {
      title: "Consultation",
      description:
        "Consult clients to visual direction, content strategy, and brand positioning.",
    },
  ],


  projectTypes: [
    "YouTube Videos",
    "Short-form Content",
    "Reels",
    "Documentary",
    "Commercials",
    "Educational Videos",
    "Personal Branding Videos",
    "Social Media Content",
    "Corporate Videos",
    "Podcast Videos",
  ],

  tools: ["Adobe Premiere Pro", "Adobe After Effects", "Adobe Photoshop"],

  achievements: [
    "Worked with leading creators, educators, and brands in Bangladesh as a professional video editor and visual consultant.",
    "Built a strong portfolio across content creation, digital campaigns, podcasts, branded content, and social media.",
    "Recognized within the creator and editing community for my editing style, creative problem-solving, and attention to visual storytelling.",
    "Invited as a guest speaker to share professional insights on video editing, content creation, and visual communication.",
    "Trained aspiring editors through professional video editing courses and hands-on project-based learning.",
    "Expanded my role beyond editing into creative direction, brand consulting, and visual content strategy.",
    "Contributed to the development of editing tools and plugins for Adobe Premiere Pro and After Effects.",
  ],
};
