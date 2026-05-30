import {
  ShieldCheck,
  Zap,
  Gift,
  MonitorSmartphone,
  Lock,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type Benefit = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const benefits: Benefit[] = [
  {
    title: "Private by design",
    description:
      "Your videos are meant to stay yours. The experience is built around processing the files you choose, on your terms.",
    icon: Lock,
  },
  {
    title: "Genuinely free",
    description:
      "Core tools are free to use with no sign-up wall. Honest, simple, and made for everyday creators.",
    icon: Gift,
  },
  {
    title: "Fast & focused",
    description:
      "A clean, tool-first flow that gets you from file to result without clutter or confusing steps.",
    icon: Zap,
  },
  {
    title: "Works everywhere",
    description:
      "A responsive interface tuned for mobile, tablet, and desktop, so you can work from any device.",
    icon: MonitorSmartphone,
  },
  {
    title: "Safe & respectful",
    description:
      "Designed for content you own or have permission to use — never for protected or unauthorized media.",
    icon: ShieldCheck,
  },
  {
    title: "Built to grow",
    description:
      "A premium foundation with more creator-friendly tools and improvements arriving over time.",
    icon: Sparkles,
  },
];

export type Step = {
  step: string;
  title: string;
  description: string;
};

export const steps: Step[] = [
  {
    step: "01",
    title: "Add your video",
    description:
      "Upload a file you own, or paste a direct link to a public video you have permission to use.",
  },
  {
    step: "02",
    title: "Pick a tool",
    description:
      "Choose what you want to do — convert, compress, trim, resize, and more from one place.",
  },
  {
    step: "03",
    title: "Get your result",
    description:
      "Preview and save the output. Quick, clean, and ready to share wherever you need it.",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "Is QuickVideoTools really free?",
    answer:
      "Yes. The core online video tools are free to use. You can work with your own files without creating an account.",
  },
  {
    question: "Are the tools working yet?",
    answer:
      "Not yet. This is the website foundation. The in-browser video processing tools are launching soon — the interface you see is an honest preview of what's coming.",
  },
  {
    question: "What kind of videos can I use?",
    answer:
      "Use these tools only for files or media you own or have permission to process. We do not support private, paid, login-protected, DRM-protected, or unauthorized copyrighted media.",
  },
  {
    question: "Do I need to install anything?",
    answer:
      "No installs and no plugins. QuickVideoTools is designed to run in your web browser on desktop and mobile.",
  },
  {
    question: "Will my files be uploaded to a server?",
    answer:
      "The product is being built with a privacy-first mindset focused on processing the files you choose. Full details will be published alongside each tool at launch.",
  },
  {
    question: "Which devices are supported?",
    answer:
      "The site is fully responsive and works across modern browsers on phones, tablets, and computers.",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "compress-video-without-losing-quality",
    title: "How to compress video without wrecking the quality",
    excerpt:
      "A practical look at bitrate, resolution, and codecs so your clips stay sharp while getting smaller.",
    category: "Guides",
    readTime: "5 min read",
  },
  {
    slug: "best-aspect-ratios-for-social",
    title: "The best aspect ratios for reels, shorts, and feed posts",
    excerpt:
      "Vertical, square, or widescreen? A simple cheat sheet for framing video for every platform.",
    category: "Creators",
    readTime: "4 min read",
  },
  {
    slug: "mp4-vs-webm",
    title: "MP4 vs WebM: which format should creators choose?",
    excerpt:
      "Understand the trade-offs between the two most common web video formats and when to use each.",
    category: "Formats",
    readTime: "6 min read",
  },
];
