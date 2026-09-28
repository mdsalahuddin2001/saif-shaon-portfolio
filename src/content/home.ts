// Placeholder copy + media cloned 1:1 from https://cliplabstudio.framer.ai/ (option B, 2026-09-28).
// Every string and file here belongs to the Cliplab template — replace with Saif's real content before launch.
export const placeholder = true;

const m = "/media";

export const nav = {
  brand: "Cliplab Studio",
  links: [
    { label: "Why Chose Us?", href: "#why-chose-us" },
    { label: "Curriculum", href: "#curriculum" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
};

export const hero = {
  pill: "Limited seats only",
  title: "Master Video Editing with Expert-Led Courses",
  summary: "We create high-energy, engaging edits that keep viewers hooked and help you grow your audience.",
  cta: { label: "Enroll Now for $299", href: "#pricing" },
  avatars: [`${m}/avatar-1.png`, `${m}/avatar-2.png`, `${m}/avatar-3.png`],
  trusted: "Trusted by 1000+Creators",
  video: `${m}/hero.mp4`,
  poster: `${m}/mentor.webp`,
  logosTitle: "Trusted by professionals at",
  // [sprite id, width, height] — sizes from the live site at 1440px.
  logos: [
    ["logo-1", 62, 24],
    ["logo-2", 47, 30],
    ["logo-3", 206, 32],
    ["logo-4", 133, 33],
    ["logo-5", 173, 32],
    ["logo-6", 139, 32],
  ] as const,
};

export const about = {
  label: "Who We Are",
  text: "We help beginners become confident creators and give pros the skills to edit sharper, tell better stories, and grow a profitable editing career.",
  stats: [
    { value: 1500, label: "Students trained worldwide." },
    { value: 150, label: "Hours of step by step lessons." },
    { value: 900, label: "Students landed new editing clients." },
  ],
};

export const why = {
  pill: "Why Chose Us?",
  title: ["Learn From Experts.", "Edit Like a Pro"],
  text: "We go beyond theory, our focus is real projects, real practice, real skills.",
  cards: [
    { icon: "i-monitor-play", title: "Industry-Level Training", text: "Master the key techniques used by professional editors everywhere." },
    { icon: "i-butterfly", title: "Beginner-Friendly, Expert-Led", text: "Learn from real editors who share their best workflows and shortcuts." },
    { icon: "i-pen", title: "Learn by Doing", text: "Build real projects that grow your portfolio and prove your skills." },
    { icon: "i-book", title: "Flexible, Self-Paced Learning", text: "Study anytime, anywhere—at the pace that fits your life." },
    { icon: "i-handshake", title: "Career & Freelance Support", text: "Access templates, guidance, and strategies to start earning from editing." },
    { icon: "i-certificate", title: "Completion Certificate", text: "Earn a professional certificate to showcase on your portfolio" },
  ],
};

export const curriculum = {
  pill: "Curriculum",
  title: ["Master Editing With", "Step-by-Step Courses"],
  text: "A complete beginner-to-expert training program designed to turn you into a professional video editor.",
  join: {
    title: "Join Today",
    text: "Start building industry-level editing skills today and transform your creativity into a powerful, in-demand skillset that opens doors to real opportunities.",
    note: "Limited seats available",
  },
  modules: [
    {
      title: "Editing Basics & Software Mastery",
      items: [
        "Introduction to video editing terminology & workflow",
        "Understanding resolution, frame rate, aspect ratios",
        "Installing & setting up Premiere Pro / DaVinci Resolve",
        " Exploring the interface: panels, tools, shortcuts",
        "Importing media & creating organized project folders",
        "Building your first timeline and placing your first clips",
        "Saving projects & understanding autosave/backup",
      ],
    },
    {
      title: "Timeline Tools, Story Building & Clip Management",
      items: [
        "Proper clip arrangement for storytelling flow",
        "Working with multiple layers of video",
        "Adjusting clip speed: slow motion & time remapping",
        "Adding jump cuts, match cuts & L-cuts / J-cuts",
        "Audio syncing & aligning clips manually",
        "Using markers & labels for timeline organization",
        "Editing a complete 45–60 second sequence",
      ],
    },
    {
      title: "Audio Editing, Sound Design & Cleanup",
      items: [
        "Understanding audio channels & waveforms",
        "Cleaning background noise using built-in tools",
        "Balancing volume using gain, levels & keyframes",
        "Enhancing speech clarity with EQ",
        "Using compression for polished dialogue",
        "Selecting and placing background music",
        "Adding sound effects & transitions",
      ],
    },
    {
      title: "Color Correction, Grading & Visual Enhancement",
      items: [
        "Exposure correction: highlights, shadows, contrast",
        "White balance & color temperature adjustments",
        "Introduction to scopes (waveform, vector scope)",
        "Fixing common issues: overexposure, color casts",
        "Creating a basic cinematic look",
        "Applying & adjusting LUTs",
        "Matching color between multiple shots",
      ],
    },
    {
      title: "Motion Graphics, Titles, Transitions & VFX Basics",
      items: [
        "Creating animated titles & lower thirds",
        "Using keyframes for smooth motion (scale, position, opacity)",
        "Green screen keying & simple chroma removal",
        "Building simple logo intros",
        "Designing clean transitions without plugins",
        "Masking basics for selective adjustments",
        "Adding subtle effects: film grain, light leaks",
      ],
    },
    {
      title: "Advanced Editing Workflow, Exporting & Portfolio Project",
      items: [
        "Working with proxies for smooth editing",
        "Multi-cam editing workflow (syncing & switching angles)",
        "Understanding RAW/LOG footage & color space",
        "Organizing files for client delivery",
        "Exporting for YouTube, Instagram, and commercial use",
        "Mastering codecs, bitrates & format settings",
        "Review & feedback process for clients",
      ],
    },
  ],
};

export const works = {
  pill: "Student Works",
  title: ["Real Skills. Real Results", "From Real Students"],
  text: "The skills our students build create powerful, life-changing results.",
  items: [
    { name: "John Jacob", avatar: `${m}/work-av-1.webp`, video: `${m}/work-1.mp4` },
    { name: "Esther Howard", avatar: `${m}/work-av-2.webp`, video: `${m}/work-2.mp4` },
    { name: "Cameron Williamson", avatar: `${m}/work-av-3.webp`, video: `${m}/work-3.mp4` },
    { name: "Robert Fox", avatar: `${m}/work-av-4.webp`, video: `${m}/work-4.mp4` },
  ],
};

const features = [
  "Full course access",
  "Video tutorials",
  "Mentor support",
  "Community access",
  "Downloadable resources",
  "Course completion certificate",
  "Job and client support",
];

export const pricing = {
  pill: "Pricing",
  title: ["Choose a Plan That Fits", "Your Journey"],
  text: "Flexible payment options let you start learning today without financial stress.",
  plans: [
    { name: "Basic Plan", price: "$299/m", pro: false, features: features.map((f, i) => ({ label: f, on: i < 3 })) },
    { name: "Pro Plan", price: "$499/m", pro: true, features: features.map((f) => ({ label: f, on: true })) },
  ],
  cta: { label: "Get Started", href: "#contact" },
};

export const mentor = {
  pill: "Instructor",
  title: ["Meet the Mentor", "Behind the Magic"],
  text: "Learn directly from a seasoned industry editor dedicated to your growth.",
  image: `${m}/mentor.webp`,
  name: "Danial Cruze",
  role: "Senior Video Editor at Zenith",
  bio: "Award-winning editor with over a decade of experience crafting commercials, documentaries, and social campaigns. He’s collaborated with top-tier brands and creative teams worldwide, and now he’s sharing every practical skill, workflow, and creative insight he’s gained—without holding anything back.",
};

export const socials = [
  { icon: "i-x", label: "X", href: "https://www.x.com" },
  { icon: "i-linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
  { icon: "i-instagram", label: "Instagram", href: "https://www.instagram.com/" },
];

export const testimonials = {
  pill: "Testimonials",
  title: ["Hear From our students"],
  text: "Our users deliver real results while enjoying a seamless learning experience.",
  items: [
    { name: "Cooper Geidt", image: `${m}/t-1.webp`, quote: "\"The courses are so well-structured, the whole learning platform is fantastic!\"" },
    { name: "Emily John", image: `${m}/t-2.webp`, quote: "“I went from total beginner to editing paid wedding videos within months”" },
    { name: "Charlotte Bennett", image: `${m}/t-3.webp`, quote: "\"The community support and fast feedback made all the difficult parts simple.\"" },
    { name: "Henry Caldwell", image: `${m}/t-4.webp`, quote: "\"Intuitive user interface! It was easy to track progress and find resources.\"" },
    { name: "John Jacob", image: `${m}/t-5.webp`, quote: "\"Content quality and mentor access set this site apart from all the others.\"" },
    { name: "Nawal Fathima", image: `${m}/t-6.webp`, quote: "\"High-quality videos and simple navigation—the best learning experience yet.\"" },
  ],
};

export const faq = {
  pill: "FAQ",
  title: ["Questions Students", "Ask Us Often"],
  text: "Clear, honest answers designed to help you start your editing journey confidently.",
  cta: { label: "Get in Touch", href: "#contact" },
  items: [
    { q: "Do I need editing experience to start?", a: "Not at all—our course begins with the basics and gradually builds to advanced techniques smoothly." },
    { q: "Which software do you teach with?", a: "Mainly Adobe Premiere Pro, but the concepts apply to Resolve and Final Cut too." },
    { q: "Will I get project files to practice?", a: "Yes, every module includes downloadable footage, sound, and presets for hands-on learning, exclusive resources." },
    { q: "How long do I have course access?", a: "You receive lifetime access, including all future updates and added modules." },
    { q: "Can I start earning from editing after this course?", a: "Absolutely. We provide freelancing guidance, pricing templates, and client-ready workflows comprehensively." },
  ],
};

export const footer = {
  title: ["Your Editing Journey", "Starts With One Click"],
  text: "Join thousands of editors who transformed their skills with Daniel.",
  columns: [
    {
      title: "Navigation",
      links: [
        { label: "Home", href: "#hero" },
        { label: "Curriculum", href: "#curriculum" },
        { label: "Pricing", href: "#pricing" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms", href: "#" },
      ],
    },
  ],
  copyright: "Copyrights ©2025. All right reserved",
  credit: { label: "Design by", name: "Faris", href: "https://x.com/Faris_rzk" },
  wordmark: "cliplab",
};
