/** Central brand / site configuration used across the app. */
export const site = {
  name: "QuickVideoTools",
  domain: "quickvideotools.in",
  url: "https://quickvideotools.in",
  positioning: "Free Online Video Tools for Creators",
  tagline: "Convert, compress, trim, and edit your own videos online.",
  description:
    "Free online video tools for creators. Convert, compress, trim, resize, and manage your own video files directly in your browser. No sign-up required.",
} as const;

/** Primary header navigation. */
export const nav = [
  { label: "Tools", href: "/tools" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
] as const;

/** Footer link groups. */
export const footerNav: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Explore",
    links: [
      { label: "All Tools", href: "/tools" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "About", href: "/about" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
];
