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

export const nav = [
  { label: "Tools", href: "/#tools" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Benefits", href: "/#benefits" },
  { label: "FAQ", href: "/#faq" },
] as const;
