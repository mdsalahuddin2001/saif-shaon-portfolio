// Masterclass page (/masterclass). Layout follows starconnect.com/webinar/17; all class copy is the client's,
// verbatim (supplied 2026-12-01). Date, time, seats, duration and refund policy were not supplied, so the page
// doesn't show them. Booking goes to a pre-filled WhatsApp message until there's a payment/booking link.
import { site } from "./site";

const enrollMessage = "আমি Live Editing Masterclass (Session 02) এ জয়েন করতে চাই।";

export const masterclass = {
  title: "Live Editing Masterclass by Saif Shaon || Session 02",
  session: "Session 02",
  // placeholder: set to the Session 02 poster in /public (wide, ~1280×470 like the reference) when the client sends it.
  poster: null as string | null,
  intro: [
    "এই ৩টি লাইভ ক্লাসে আমি রিয়েল প্রজেক্ট ব্যবহার করে দেখাবো Baap Ka Beta চ্যানেলের ভিডিওতে আমি কীভাবে A–Z কাজ করি।",
    "এটি কোনো থিওরিটিক্যাল কোর্স না। সম্পূর্ণ প্র্যাকটিক্যাল, রিয়েল ফাইল, রিয়েল ওয়ার্কফ্লো।",
  ],
  fee: { heading: "💰 কোর্স ফি", amount: "৯৯৯ টাকা", classes: "মোট ৩টি ক্লাস", price: 999, currency: "BDT" },
  modulesHeading: "📌 ক্লাসে যা যা দেখানো হবে",
  modules: [
    {
      title: "Professional Editing Workflow",
      topics: ["Raw footage organize করা", "Story building & pacing", "Hook তৈরি করার টেকনিক", "Engagement ধরে রাখার কাটিং স্টাইল"],
    },
    {
      title: "Cinematic Color Grading",
      topics: ["Basic color correction", "Skin tone balance", "Cinematic LUT ব্যবহার", "Brand mood অনুযায়ী grading"],
    },
    {
      title: "Sound Design & Audio Polish",
      topics: ["Dialogue clean up", "Background music selection", "Cinematic sound effects", "Punchy transition sound"],
    },
    {
      title: "Motion Graphics & Text Animation",
      topics: ["Dynamic text animation", "Kinetic typography", "Lower thirds design", "Branding consistent visual style"],
    },
    { title: "VFX & Visual Enhancement", topics: ["VFX breakdown", "3D Tracking", "Rotoscoping", "2D Tracking"] },
    { title: "AI Generation & Smart Tools", topics: ["AI voice enhancement", "AI Video Generation"] },
  ],
  audience: {
    heading: "🎯 এই ক্লাস কার জন্য?",
    items: [
      "যারা প্রিমিয়াম ভিডিও এডিটর হতে চান",
      "যারা অলরেডি বেসিক এডিটিং জানেন",
      "যারা ক্লায়েন্ট প্রজেক্টে কাজ করছেন",
      "যারা নিজের স্কিল আপগ্রেড করতে চান",
    ],
  },
  outcomes: {
    heading: "⚡ এই ক্লাস শেষে আপনি শিখবেন:",
    items: [
      "কিভাবে ভাইরাল-স্টাইল এডিটিং করা হয়",
      "কিভাবে প্রিমিয়াম ক্লায়েন্ট স্ট্যান্ডার্ড মেইনটেইন করতে হয়",
      "কিভাবে ভিডিওর ইমপ্যাক্ট ২x বাড়ানো যায়",
      "কিভাবে একটি চ্যানেলের ব্র্যান্ড ভ্যালু বাড়ানো যায়",
    ],
  },
  software: { heading: "🛠 সফটওয়্যার", items: ["Adobe Premiere Pro", "Adobe After Effects", "প্রয়োজনীয় Plugins & AI Tools"] },
  format: { heading: "📅 ফরম্যাট", items: ["Live class (Screen share + breakdown)", "Q&A session", "Real project file demonstration"] },
  enroll: {
    label: "Enroll on WhatsApp",
    href: `${site.contact.whatsappLink}?text=${encodeURIComponent(enrollMessage)}`,
  },
  help: {
    title: `Get help from ${site.name}`,
    text: "Not sure if this class is right for you? Send a message and ask before you enroll.",
    cta: { label: "Ask a question", href: "/contact" },
  },
};
