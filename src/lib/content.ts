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
    question: "Is the MP4 to MP3 converter working?",
    answer:
      "Yes — the MP4 to MP3 converter is live now. Upload an MP4, MOV, or WebM file you own and it converts to MP3 entirely in your browser. More tools are in development and will be added soon.",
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

/** Extra questions for the dedicated FAQ page, combined with `faqs` above. */
export const extraFaqs: FaqItem[] = [
  {
    question: "Who is QuickVideoTools for?",
    answer:
      "Everyday creators, students, and professionals who want simple, honest tools for the video files they own — without installing software.",
  },
  {
    question: "Do you support downloading from social or streaming platforms?",
    answer:
      "No. QuickVideoTools is not a platform downloader. It is built for files you own or have permission to process, and direct public media file links you are permitted to use.",
  },
  {
    question: "Will there be paid features later?",
    answer:
      "The core tools are planned to stay free. Optional premium features and advertising may be introduced in the future, with the required consent and approvals in place.",
  },
];
