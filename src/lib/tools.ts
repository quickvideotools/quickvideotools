import {
  Music,
  Minimize2,
  Scissors,
  Film,
  Image as ImageIcon,
  AudioLines,
  Ratio,
  Repeat2,
  VolumeX,
  Link2,
  type LucideIcon,
} from "lucide-react";

export type ToolFaq = { question: string; answer: string };

export type FormatGroup = { label: string; items: string[] };

export type ToolStep = { title: string; description: string };

export type ToolBenefit = { title: string; description: string };

export type Tool = {
  slug: string;
  /** Short name used on cards and nav. */
  name: string;
  /** SEO H1 for the tool page. */
  h1: string;
  /** One-line card description. */
  tagline: string;
  /** Intro paragraphs explaining the use case. */
  intro: string[];
  icon: LucideIcon;
  /** Tailwind gradient class pair for the icon tile. */
  accent: string;
  /** Which input methods the placeholder launcher shows. */
  inputMode: "upload" | "url" | "both";
  supportedFormats: FormatGroup[];
  steps: ToolStep[];
  benefits: ToolBenefit[];
  faqs: ToolFaq[];
  /** Slugs of related tools. */
  related: string[];
  /** Shown in the homepage featured grid. */
  featured?: boolean;
  /**
   * 'live'         — tool is functional; shows "Available now" badge.
   * 'coming-soon'  — placeholder UI only; shows "Soon" badge (default).
   */
  status?: "live" | "coming-soon";
  metaTitle: string;
  metaDescription: string;
};

const RESPONSIBLE_FAQ: ToolFaq = {
  question: "Can I use this with any video?",
  answer:
    "Only with files or media you own or have permission to process. We do not support private, paid, login-protected, DRM-protected, or unauthorized copyrighted media.",
};

const COMING_SOON_FAQ = (label: string): ToolFaq => ({
  question: `Is the ${label} working yet?`,
  answer:
    "Not yet. This page is an honest preview of the interface. The in-browser processing feature is being prepared and will go live in a later update.",
});

const FREE_FAQ: ToolFaq = {
  question: "Will it be free to use?",
  answer:
    "Yes. The core tools are planned to be free to use, with no account required to get started.",
};

export const tools: Tool[] = [
  {
    slug: "mp4-to-mp3",
    name: "MP4 to MP3",
    h1: "MP4 to MP3 Converter — Extract Audio in Your Browser",
    tagline: "Convert your own MP4, MOV or WebM video to MP3 audio — free, in your browser.",
    intro: [
      "Convert a video file you own into a portable MP3 audio track — right in your browser. No uploads, no accounts, no software to install. The conversion runs locally using WebAssembly, so your file never leaves your device.",
      "Upload an MP4, MOV or WebM file up to 100 MB, click Convert, and download your MP3. Ideal for extracting audio from talks, music sessions, voice memos, and any other recordings you own.",
    ],
    icon: Music,
    accent: "from-electric to-cyan",
    inputMode: "upload",
    supportedFormats: [
      { label: "Video input", items: ["MP4", "MOV", "WebM"] },
      { label: "Audio output", items: ["MP3"] },
      { label: "Max file size", items: ["100 MB"] },
    ],
    steps: [
      {
        title: "Add your video",
        description:
          "Drop or browse for an MP4, MOV or WebM file you own — up to 100 MB.",
      },
      {
        title: "Click Convert to MP3",
        description:
          "Your file is processed locally in your browser using WebAssembly. Nothing is uploaded — conversion happens on your device.",
      },
      {
        title: "Download your MP3",
        description:
          "When conversion is complete, click Download MP3 to save your audio file.",
      },
    ],
    benefits: [
      {
        title: "Stays on your device",
        description:
          "Conversion runs entirely in your browser using WebAssembly — your video is never uploaded to any server.",
      },
      {
        title: "Lightweight audio files",
        description:
          "Audio is far smaller than video, making it easy to store, share, and listen to anywhere.",
      },
      {
        title: "No installs needed",
        description:
          "Works in your browser on desktop and mobile — nothing to download or set up.",
      },
    ],
    faqs: [
      {
        question: "Is my file uploaded to a server?",
        answer:
          "No. The entire conversion runs locally in your browser using WebAssembly. Your video file is never sent to QuickVideoTools servers or any third party.",
      },
      {
        question: "What file size is supported?",
        answer:
          "The free browser-based converter supports files up to 100 MB. Larger files are not supported in this version.",
      },
      {
        question: "Which video formats are accepted?",
        answer:
          "The converter accepts MP4, MOV, and WebM files that contain an audio track. Output is MP3 at 192 kbps stereo.",
      },
      RESPONSIBLE_FAQ,
      {
        question: "Is it free?",
        answer:
          "Yes. The MP4 to MP3 converter is free to use with no account required.",
      },
    ],
    related: ["audio-cutter", "video-compressor", "mute-video"],
    featured: true,
    status: "live",
    metaTitle: "MP4 to MP3 Converter — Free, In-Browser Audio Extraction",
    metaDescription:
      "Convert your own MP4, MOV or WebM video to MP3 audio free, directly in your browser. No uploads, no sign-up. Files stay on your device. Supports up to 100 MB.",
  },
  {
    slug: "video-compressor",
    name: "Video Compressor",
    h1: "Video Compressor — Shrink Video File Size Online",
    tagline: "Reduce large video files while keeping clean, watchable quality.",
    intro: [
      "A video compressor makes a large clip smaller so it is easier to upload, email, or store, while doing its best to preserve the quality you actually notice.",
      "QuickVideoTools is preparing a browser-based compressor focused on simple, sensible presets. The interface below previews how it will work once processing is live.",
    ],
    icon: Minimize2,
    accent: "from-cyan to-electric",
    inputMode: "both",
    supportedFormats: [
      { label: "Input", items: ["MP4", "MOV", "WebM", "MKV"] },
      { label: "Output", items: ["MP4", "WebM"] },
    ],
    steps: [
      {
        title: "Add your video",
        description: "Upload a file you own or paste a direct public link.",
      },
      {
        title: "Choose a compression level",
        description:
          "Pick a balance between smaller size and higher quality (controls coming soon).",
      },
      {
        title: "Save the smaller file",
        description: "Download your compressed video, ready to share faster.",
      },
    ],
    benefits: [
      {
        title: "Share faster",
        description: "Smaller files upload and send more quickly on any connection.",
      },
      {
        title: "Save space",
        description: "Free up storage on your phone, laptop, or cloud drive.",
      },
      {
        title: "Keep it watchable",
        description: "Sensible presets aim to keep quality where it matters most.",
      },
    ],
    faqs: [
      COMING_SOON_FAQ("video compressor"),
      {
        question: "Will compressing reduce quality?",
        answer:
          "Some quality trade-off is normal when reducing file size. The goal is to keep clips clear and watchable while making them noticeably smaller.",
      },
      RESPONSIBLE_FAQ,
      FREE_FAQ,
    ],
    related: ["mp4-to-mp3", "video-resizer", "mov-to-mp4"],
    featured: true,
    metaTitle: "Video Compressor — Reduce Video Size Online Free",
    metaDescription:
      "Compress your own videos online to a smaller size while keeping good quality. Free, browser-based tool from QuickVideoTools. Coming soon.",
  },
  {
    slug: "video-trimmer",
    name: "Video Trimmer",
    h1: "Video Trimmer — Cut and Shorten Clips Online",
    tagline: "Trim away the parts you don't need and keep the best moments.",
    intro: [
      "A video trimmer lets you cut the start, end, or middle of a clip so you keep only the section that matters — handy for tidying recordings before you share them.",
      "QuickVideoTools is building a clean, browser-based trimmer. The preview below shows the planned interface while the processing feature is being prepared.",
    ],
    icon: Scissors,
    accent: "from-electric-bright to-cyan",
    inputMode: "both",
    supportedFormats: [
      { label: "Input", items: ["MP4", "MOV", "WebM", "MKV"] },
      { label: "Output", items: ["MP4", "WebM"] },
    ],
    steps: [
      {
        title: "Add your video",
        description: "Upload a file you own or paste a direct public link.",
      },
      {
        title: "Set your start and end points",
        description: "Choose where the clip should begin and end (controls coming soon).",
      },
      {
        title: "Save your trimmed clip",
        description: "Export just the section you kept, ready to use.",
      },
    ],
    benefits: [
      {
        title: "Remove dead air",
        description: "Cut long intros, pauses, and mistakes for a tighter result.",
      },
      {
        title: "Make short clips",
        description: "Turn a long recording into a focused highlight.",
      },
      {
        title: "Simple and fast",
        description: "A clear, tool-first flow with no clutter.",
      },
    ],
    faqs: [
      COMING_SOON_FAQ("video trimmer"),
      {
        question: "Will trimming re-encode my whole video?",
        answer:
          "The tool is being designed to keep the process simple and quality-friendly. Exact behaviour will be documented when the feature launches.",
      },
      RESPONSIBLE_FAQ,
      FREE_FAQ,
    ],
    related: ["video-compressor", "mp4-to-gif", "audio-cutter"],
    featured: true,
    metaTitle: "Video Trimmer — Cut Video Clips Online Free",
    metaDescription:
      "Trim and shorten your own videos online. Keep only the moments you need with this free browser-based tool from QuickVideoTools. Coming soon.",
  },
  {
    slug: "mp4-to-gif",
    name: "MP4 to GIF",
    h1: "MP4 to GIF Converter — Turn Clips Into Looping GIFs",
    tagline: "Turn a short section of your video into a lightweight, looping GIF.",
    intro: [
      "An MP4 to GIF converter turns a short part of a video you own into an animated, looping image — useful for quick reactions, demos, and visual notes.",
      "QuickVideoTools is preparing a browser-based GIF maker. The interface below is a preview while the processing feature is being finalised.",
    ],
    icon: Film,
    accent: "from-cyan-bright to-electric",
    inputMode: "both",
    supportedFormats: [
      { label: "Input", items: ["MP4", "MOV", "WebM"] },
      { label: "Output", items: ["GIF"] },
    ],
    steps: [
      {
        title: "Add your video",
        description: "Upload a clip you own or paste a direct public link.",
      },
      {
        title: "Pick the section",
        description: "Choose the short range you want to loop (controls coming soon).",
      },
      {
        title: "Create your GIF",
        description: "Export a lightweight looping GIF, ready to share.",
      },
    ],
    benefits: [
      {
        title: "Loop the highlight",
        description: "Capture a fun or useful moment as a repeating animation.",
      },
      {
        title: "Lightweight output",
        description: "Short GIFs are easy to drop into messages and docs.",
      },
      {
        title: "No watermark goals",
        description: "Built to keep your output clean and yours.",
      },
    ],
    faqs: [
      COMING_SOON_FAQ("MP4 to GIF converter"),
      {
        question: "How long can the GIF be?",
        answer:
          "GIFs work best when short. The tool will encourage brief sections to keep file sizes small and smooth.",
      },
      RESPONSIBLE_FAQ,
      FREE_FAQ,
    ],
    related: ["video-trimmer", "video-resizer", "thumbnail-extractor"],
    featured: true,
    metaTitle: "MP4 to GIF Converter — Make GIFs From Video Online",
    metaDescription:
      "Convert a short part of your own MP4 video into a looping GIF online. Free, browser-based tool from QuickVideoTools. Coming soon.",
  },
  {
    slug: "thumbnail-extractor",
    name: "Thumbnail Extractor",
    h1: "Thumbnail Extractor — Grab a Still Frame From Video",
    tagline: "Capture a crisp still frame from any moment to use as a thumbnail.",
    intro: [
      "A thumbnail extractor lets you save a single frame from your own video as an image — ideal for cover images, previews, and visual references.",
      "QuickVideoTools is building this as a browser-based tool. The preview below shows the planned flow while the processing feature is prepared.",
    ],
    icon: ImageIcon,
    accent: "from-electric to-cyan-bright",
    inputMode: "both",
    supportedFormats: [
      { label: "Input", items: ["MP4", "MOV", "WebM"] },
      { label: "Image output", items: ["JPG", "PNG"] },
    ],
    steps: [
      {
        title: "Add your video",
        description: "Upload a file you own or paste a direct public link.",
      },
      {
        title: "Pick the frame",
        description: "Scrub to the exact moment you want to capture (controls coming soon).",
      },
      {
        title: "Save the image",
        description: "Export the frame as a JPG or PNG.",
      },
    ],
    benefits: [
      {
        title: "Perfect cover images",
        description: "Choose the most eye-catching frame for your thumbnail.",
      },
      {
        title: "High-quality stills",
        description: "Save a clean image straight from your source video.",
      },
      {
        title: "Quick previews",
        description: "Grab reference frames for editing or sharing.",
      },
    ],
    faqs: [
      COMING_SOON_FAQ("thumbnail extractor"),
      {
        question: "What image quality will I get?",
        answer:
          "The captured frame quality depends on your source video. Higher-resolution videos produce sharper stills.",
      },
      RESPONSIBLE_FAQ,
      FREE_FAQ,
    ],
    related: ["mp4-to-gif", "video-resizer", "video-trimmer"],
    featured: true,
    metaTitle: "Thumbnail Extractor — Get a Frame From Video Online",
    metaDescription:
      "Extract a still frame from your own video and save it as an image. Free, browser-based thumbnail grabber from QuickVideoTools. Coming soon.",
  },
  {
    slug: "audio-cutter",
    name: "Audio Cutter",
    h1: "Audio Cutter — Trim Audio Tracks Online",
    tagline: "Cut and shorten an audio track from your own media.",
    intro: [
      "An audio cutter lets you trim an audio file or the sound from a video you own, keeping just the section you need — useful for ringtones, samples, and clean clips.",
      "QuickVideoTools is preparing a browser-based audio cutter. The interface below previews the planned experience while processing is finalised.",
    ],
    icon: AudioLines,
    accent: "from-cyan to-electric-bright",
    inputMode: "both",
    supportedFormats: [
      { label: "Input", items: ["MP3", "WAV", "AAC", "MP4 (audio)"] },
      { label: "Output", items: ["MP3", "WAV"] },
    ],
    steps: [
      {
        title: "Add your audio or video",
        description: "Upload a file you own or paste a direct public link.",
      },
      {
        title: "Set the cut points",
        description: "Choose the start and end of the section to keep (controls coming soon).",
      },
      {
        title: "Save the clip",
        description: "Export your trimmed audio, ready to use.",
      },
    ],
    benefits: [
      {
        title: "Keep the best part",
        description: "Trim out silence and keep only the section you want.",
      },
      {
        title: "Make short clips",
        description: "Create ringtones, samples, or quick audio notes.",
      },
      {
        title: "Simple controls",
        description: "A focused, easy interface for quick edits.",
      },
    ],
    faqs: [
      COMING_SOON_FAQ("audio cutter"),
      {
        question: "Can I cut audio from a video?",
        answer:
          "Yes — the tool is being built to accept the audio from videos you own, as well as standalone audio files.",
      },
      RESPONSIBLE_FAQ,
      FREE_FAQ,
    ],
    related: ["mp4-to-mp3", "mute-video", "video-trimmer"],
    metaTitle: "Audio Cutter — Trim Audio Online Free",
    metaDescription:
      "Cut and trim your own audio tracks online. Free, browser-based audio cutter from QuickVideoTools. Coming soon.",
  },
  {
    slug: "video-resizer",
    name: "Video Resizer",
    h1: "Video Resizer — Change Video Dimensions Online",
    tagline: "Resize and reframe video for reels, shorts, square, or widescreen.",
    intro: [
      "A video resizer changes the dimensions or aspect ratio of a clip you own, so it fits the layout you need — vertical for reels and shorts, square for feeds, or widescreen for standard players.",
      "QuickVideoTools is building a browser-based resizer with common presets. The preview below shows the planned interface while processing is finalised.",
    ],
    icon: Ratio,
    accent: "from-cyan-bright to-electric-bright",
    inputMode: "both",
    supportedFormats: [
      { label: "Input", items: ["MP4", "MOV", "WebM"] },
      { label: "Output", items: ["MP4", "WebM"] },
    ],
    steps: [
      {
        title: "Add your video",
        description: "Upload a file you own or paste a direct public link.",
      },
      {
        title: "Choose a size or ratio",
        description: "Pick a preset like 9:16, 1:1, or 16:9 (controls coming soon).",
      },
      {
        title: "Save the resized video",
        description: "Export your reframed clip, ready for its destination.",
      },
    ],
    benefits: [
      {
        title: "Fit every layout",
        description: "Reframe one recording for vertical, square, and widescreen.",
      },
      {
        title: "Handy presets",
        description: "Common ratios make resizing quick and predictable.",
      },
      {
        title: "Consistent output",
        description: "Keep your clips looking right wherever they appear.",
      },
    ],
    faqs: [
      COMING_SOON_FAQ("video resizer"),
      {
        question: "Which aspect ratios will be supported?",
        answer:
          "Common creator ratios such as 9:16, 1:1, 4:5, and 16:9 are planned, along with custom dimensions.",
      },
      RESPONSIBLE_FAQ,
      FREE_FAQ,
    ],
    related: ["video-compressor", "mp4-to-gif", "video-trimmer"],
    featured: true,
    metaTitle: "Video Resizer — Resize & Reframe Video Online",
    metaDescription:
      "Resize your own videos for reels, shorts, square, or widescreen. Free, browser-based video resizer from QuickVideoTools. Coming soon.",
  },
  {
    slug: "mov-to-mp4",
    name: "MOV to MP4",
    h1: "MOV to MP4 Converter — Convert Video Format Online",
    tagline: "Convert your own MOV files to widely compatible MP4.",
    intro: [
      "A MOV to MP4 converter changes a video you own from Apple's MOV format into MP4, which plays more widely across devices, editors, and platforms.",
      "QuickVideoTools is preparing a browser-based converter. The interface below is a preview while the processing feature is being finalised.",
    ],
    icon: Repeat2,
    accent: "from-electric to-cyan",
    inputMode: "both",
    supportedFormats: [
      { label: "Input", items: ["MOV", "MP4", "WebM", "MKV"] },
      { label: "Output", items: ["MP4"] },
    ],
    steps: [
      {
        title: "Add your video",
        description: "Upload a MOV file you own or paste a direct public link.",
      },
      {
        title: "Confirm output",
        description: "MP4 output settings appear when processing goes live.",
      },
      {
        title: "Save your MP4",
        description: "Download a widely compatible MP4 file.",
      },
    ],
    benefits: [
      {
        title: "Better compatibility",
        description: "MP4 plays smoothly across more devices and apps.",
      },
      {
        title: "Easier sharing",
        description: "Send a format most people and platforms accept.",
      },
      {
        title: "Editor-friendly",
        description: "MP4 is a safe choice for many editing workflows.",
      },
    ],
    faqs: [
      COMING_SOON_FAQ("MOV to MP4 converter"),
      {
        question: "Will converting change the quality?",
        answer:
          "The tool aims to preserve quality during conversion. Any settings that affect quality will be clearly shown at launch.",
      },
      RESPONSIBLE_FAQ,
      FREE_FAQ,
    ],
    related: ["video-compressor", "mp4-to-mp3", "video-resizer"],
    featured: true,
    metaTitle: "MOV to MP4 Converter — Convert Video Online Free",
    metaDescription:
      "Convert your own MOV files to MP4 online for wider compatibility. Free, browser-based converter from QuickVideoTools. Coming soon.",
  },
  {
    slug: "mute-video",
    name: "Mute Video",
    h1: "Mute Video — Remove Audio From Your Video Online",
    tagline: "Strip the sound from a video you own with one simple step.",
    intro: [
      "Muting a video removes its audio track entirely — useful when the background sound is distracting, contains noise, or simply isn't needed for your final clip.",
      "QuickVideoTools is building a browser-based mute tool. The preview below shows the planned flow while the processing feature is prepared.",
    ],
    icon: VolumeX,
    accent: "from-cyan to-electric",
    inputMode: "both",
    supportedFormats: [
      { label: "Input", items: ["MP4", "MOV", "WebM"] },
      { label: "Output", items: ["MP4", "WebM"] },
    ],
    steps: [
      {
        title: "Add your video",
        description: "Upload a file you own or paste a direct public link.",
      },
      {
        title: "Remove the audio",
        description: "Confirm you want a silent version (controls coming soon).",
      },
      {
        title: "Save the muted video",
        description: "Export your clip without its audio track.",
      },
    ],
    benefits: [
      {
        title: "Drop unwanted noise",
        description: "Remove background sound that distracts from your video.",
      },
      {
        title: "Add your own audio later",
        description: "Start clean before layering music or narration elsewhere.",
      },
      {
        title: "One simple action",
        description: "A focused tool that does exactly one thing well.",
      },
    ],
    faqs: [
      COMING_SOON_FAQ("mute video tool"),
      {
        question: "Does muting change the video itself?",
        answer:
          "Muting only removes the audio track. The visuals stay as they are in your source file.",
      },
      RESPONSIBLE_FAQ,
      FREE_FAQ,
    ],
    related: ["mp4-to-mp3", "audio-cutter", "video-trimmer"],
    featured: true,
    metaTitle: "Mute Video — Remove Audio From Video Online Free",
    metaDescription:
      "Remove the audio from your own video online. Free, browser-based mute tool from QuickVideoTools. Coming soon.",
  },
  {
    slug: "direct-public-video-url",
    name: "Direct Public Video URL",
    h1: "Direct Public Video URL — Load a File You Own by Link",
    tagline: "Work with direct public media file links such as .mp4, .mov and .webm.",
    intro: [
      "This tool is for loading a direct link to a public media file — a URL that points straight at a video file ending in .mp4, .mov, or .webm that you own or are permitted to use.",
      "It is not a platform downloader. It only handles direct file URLs you control, such as a video hosted on your own website or storage. You must own the file or have clear permission to download and process it.",
    ],
    icon: Link2,
    accent: "from-electric-bright to-cyan-bright",
    inputMode: "url",
    supportedFormats: [
      { label: "Direct file links", items: [".mp4", ".mov", ".webm"] },
    ],
    steps: [
      {
        title: "Paste a direct file link",
        description:
          "Provide a URL that points directly to a .mp4, .mov, or .webm file you own or may use.",
      },
      {
        title: "Confirm permission",
        description:
          "Make sure you own the file or have explicit permission to download and process it.",
      },
      {
        title: "Load and continue",
        description:
          "Once processing is live, the file will load so you can use it with other tools.",
      },
    ],
    benefits: [
      {
        title: "Skip re-uploading",
        description:
          "Point to a file you already host instead of uploading it again.",
      },
      {
        title: "Direct files only",
        description:
          "Designed strictly for direct media file URLs you are permitted to use.",
      },
      {
        title: "Creator-first",
        description:
          "Built for your own hosted clips and storage links.",
      },
    ],
    faqs: [
      COMING_SOON_FAQ("direct public video URL tool"),
      {
        question: "What kind of links are supported?",
        answer:
          "Only direct links to public media files that end in .mp4, .mov, or .webm and that you own or have permission to use.",
      },
      {
        question: "Can I use links from social or streaming platforms?",
        answer:
          "No. This tool does not support social media sites, private pages, paid platforms, or streaming services, and it is not for bypassing any restrictions. It only handles direct public file links you are permitted to use.",
      },
      RESPONSIBLE_FAQ,
    ],
    related: ["video-compressor", "video-trimmer", "mov-to-mp4"],
    metaTitle: "Direct Public Video URL — Load Your Own File Links",
    metaDescription:
      "Load direct public media file links (.mp4, .mov, .webm) you own or are permitted to use. Not a platform downloader. From QuickVideoTools. Coming soon.",
  },
];

export const featuredTools = tools.filter((t) => t.featured);

export function getTool(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function relatedToolsFor(tool: Tool): Tool[] {
  return tool.related
    .map((slug) => getTool(slug))
    .filter((t): t is Tool => Boolean(t));
}
