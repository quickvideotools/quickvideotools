import {
  Repeat2,
  Minimize2,
  Scissors,
  Ratio,
  AudioLines,
  Image as ImageIcon,
  Captions,
  Film,
  type LucideIcon,
} from "lucide-react";

export type Tool = {
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
  /** Accent gradient class pair used for the icon tile. */
  accent: string;
  comingSoon?: boolean;
};

/** Featured tools shown on the homepage grid. All run on files the user owns. */
export const tools: Tool[] = [
  {
    slug: "convert",
    name: "Video Converter",
    description:
      "Change your video format between MP4, WebM, MOV and more — right in your browser.",
    icon: Repeat2,
    accent: "from-electric to-cyan",
    comingSoon: true,
  },
  {
    slug: "compress",
    name: "Video Compressor",
    description:
      "Shrink large video files to share faster while keeping clean, watchable quality.",
    icon: Minimize2,
    accent: "from-cyan to-electric",
    comingSoon: true,
  },
  {
    slug: "trim",
    name: "Video Trimmer",
    description:
      "Cut out the parts you don't need and keep only the moments that matter.",
    icon: Scissors,
    accent: "from-electric-bright to-cyan",
    comingSoon: true,
  },
  {
    slug: "resize",
    name: "Video Resizer",
    description:
      "Resize and reframe video for reels, shorts, square, or widescreen layouts.",
    icon: Ratio,
    accent: "from-cyan-bright to-electric",
    comingSoon: true,
  },
  {
    slug: "extract-audio",
    name: "Audio Extractor",
    description:
      "Pull a clean audio track out of your own video as an MP3 or WAV file.",
    icon: AudioLines,
    accent: "from-electric to-cyan-bright",
    comingSoon: true,
  },
  {
    slug: "thumbnail",
    name: "Frame Grabber",
    description:
      "Capture a crisp still frame from any moment to use as a thumbnail.",
    icon: ImageIcon,
    accent: "from-cyan to-electric-bright",
    comingSoon: true,
  },
  {
    slug: "captions",
    name: "Caption Helper",
    description:
      "Add and style simple captions to make your clips clearer and more accessible.",
    icon: Captions,
    accent: "from-electric-bright to-cyan-bright",
    comingSoon: true,
  },
  {
    slug: "gif",
    name: "Video to GIF",
    description:
      "Turn a short section of your video into a lightweight, looping GIF.",
    icon: Film,
    accent: "from-cyan-bright to-electric-bright",
    comingSoon: true,
  },
];
