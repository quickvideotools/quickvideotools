import type { ToolFaq } from "@/lib/tools";

/** A run of text that may include an inline internal link. */
export type Segment = string | { text: string; href: string };

export type ArticleBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; content: Segment[] }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  h1: string;
  excerpt: string;
  category: string;
  readTime: string;
  /** ISO date for metadata + display. */
  date: string;
  /** Intro paragraphs, shown before the first in-article ad. */
  intro: Segment[][];
  body: ArticleBlock[];
  faqs: ToolFaq[];
  relatedTools: string[];
  relatedArticles: string[];
  metaTitle: string;
  metaDescription: string;
};

const RESPONSIBLE_FAQ: ToolFaq = {
  question: "Can I use these tools with any video?",
  answer:
    "Only with files or media you own or have permission to process. QuickVideoTools does not support private, paid, login-protected, DRM-protected, or unauthorized copyrighted media.",
};

export const articles: Article[] = [
  {
    slug: "how-to-convert-mp4-to-mp3-online",
    title: "How to Convert MP4 to MP3 Online (The Simple Way)",
    h1: "How to Convert MP4 to MP3 Online",
    excerpt:
      "A clear, beginner-friendly guide to turning your own MP4 videos into MP3 audio — what it means, when to do it, and how to keep quality.",
    category: "Guides",
    readTime: "6 min read",
    date: "2026-05-20",
    intro: [
      [
        "Sometimes you only need the sound. Maybe you recorded a talk, a music practice session, or a long voice note as a video, and now you want a tidy audio file you can listen to on the go. Converting ",
        "MP4 to MP3 does exactly that: it keeps the audio and drops the video.",
      ],
      [
        "This guide explains what the conversion actually does, when it is useful, and how to get a clean result. We will also point you to the ",
        { text: "MP4 to MP3 converter", href: "/tools/mp4-to-mp3" },
        " we are building at QuickVideoTools.",
      ],
    ],
    body: [
      { type: "h2", text: "What does converting MP4 to MP3 mean?" },
      {
        type: "p",
        content: [
          "An MP4 file is a container that usually holds both video and audio. An MP3 file holds audio only. Converting from one to the other means extracting the audio track and saving it in a format built for sound. The picture is discarded; the voices, music, and effects remain.",
        ],
      },
      {
        type: "p",
        content: [
          "Because audio takes far less space than video, the resulting MP3 is typically much smaller. That makes it easier to store on your phone, send to a collaborator, or drop into a podcast app.",
        ],
      },
      { type: "h2", text: "When is this useful?" },
      {
        type: "ul",
        items: [
          "Saving a recorded lecture or webinar to listen to later",
          "Pulling a music practice take out of a rehearsal video you filmed",
          "Turning a long video voice memo into a compact audio file",
          "Keeping the narration from a clip while leaving the visuals behind",
        ],
      },
      {
        type: "p",
        content: [
          "In each case the key is ownership: you should be working with a video you recorded yourself or have clear permission to use. Converting media you do not have rights to is not something we support.",
        ],
      },
      { type: "h2", text: "How to convert MP4 to MP3, step by step" },
      { type: "h3", text: "1. Add your video" },
      {
        type: "p",
        content: [
          "Upload the MP4 you own, or paste a direct public link to a file you are permitted to use. A short clip converts quickly; a long recording simply takes a little longer.",
        ],
      },
      { type: "h3", text: "2. Choose your audio quality" },
      {
        type: "p",
        content: [
          "MP3 quality is usually measured in kbps (kilobits per second). Higher numbers mean better sound and larger files. For spoken word, a moderate bitrate is plenty; for music, a higher setting keeps things crisp.",
        ],
      },
      { type: "h3", text: "3. Export and save" },
      {
        type: "p",
        content: [
          "Once the conversion finishes, you preview and save the MP3. That is the whole process — no editing skills required.",
        ],
      },
      {
        type: "p",
        content: [
          "A quick note on status: the QuickVideoTools converter is being prepared, so in-browser processing is not live just yet. The interface is ready to preview, and the feature will switch on in a later update.",
        ],
      },
      { type: "h2", text: "Tips for the best result" },
      {
        type: "ul",
        items: [
          "Start from the highest-quality source you have — you cannot add detail that was never recorded.",
          "Match the bitrate to the content: lower for speech, higher for music.",
          "If you only need part of the audio, trim it first to keep the file focused.",
        ],
      },
      {
        type: "p",
        content: [
          "If you want to shorten the result, an ",
          { text: "audio cutter", href: "/tools/audio-cutter" },
          " is handy for keeping just the section you need. And if you would rather keep the video but remove its sound entirely, the ",
          { text: "mute video tool", href: "/tools/mute-video" },
          " does the opposite job.",
        ],
      },
      { type: "h2", text: "A word on responsible use" },
      {
        type: "p",
        content: [
          "QuickVideoTools is designed for creators working with their own content. Use it only for files you own or are permitted to process. We do not support downloading or converting private, paid, login-protected, DRM-protected, or unauthorized copyrighted media.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is the MP4 to MP3 converter available now?",
        answer:
          "The interface is ready to preview, but in-browser processing is being prepared and will go live in a later update.",
      },
      {
        question: "Will I lose quality converting to MP3?",
        answer:
          "MP3 is a compressed format, so there is some trade-off. Choosing a higher bitrate keeps the audio clear, especially for music.",
      },
      RESPONSIBLE_FAQ,
    ],
    relatedTools: ["mp4-to-mp3", "audio-cutter", "mute-video"],
    relatedArticles: [
      "how-to-compress-video-without-losing-quality",
      "how-to-trim-video-online",
    ],
    metaTitle: "How to Convert MP4 to MP3 Online — Simple Guide",
    metaDescription:
      "Learn how to convert your own MP4 videos to MP3 audio online, when it helps, and how to keep quality. A clear guide from QuickVideoTools.",
  },
  {
    slug: "how-to-compress-video-without-losing-quality",
    title: "How to Compress Video Without Losing Quality",
    h1: "How to Compress Video Without Losing Quality",
    excerpt:
      "Understand bitrate, resolution, and codecs so you can make videos smaller while keeping them clear and watchable.",
    category: "Guides",
    readTime: "7 min read",
    date: "2026-05-22",
    intro: [
      [
        "Big video files are a hassle. They take ages to upload, bounce back from email, and quietly eat your storage. The good news: you can usually make a clip much smaller while keeping it perfectly watchable — if you understand the few settings that matter.",
      ],
      [
        "This guide breaks down how compression works in plain language, then shows how to apply it with the ",
        { text: "video compressor", href: "/tools/video-compressor" },
        " we are building at QuickVideoTools.",
      ],
    ],
    body: [
      { type: "h2", text: "Why are video files so large?" },
      {
        type: "p",
        content: [
          "A video is a long sequence of images plus audio. The amount of data needed to describe all those frames is what makes files heavy. Three things drive the size more than anything else: bitrate, resolution, and the codec used to encode the video.",
        ],
      },
      { type: "h3", text: "Bitrate" },
      {
        type: "p",
        content: [
          "Bitrate is how much data is used per second of video. It is the single biggest lever for file size. Lower the bitrate and the file shrinks; lower it too far and you start to see blocky artefacts. The art of compression is finding the point where the file is small but your eyes cannot tell the difference.",
        ],
      },
      { type: "h3", text: "Resolution" },
      {
        type: "p",
        content: [
          "Resolution is the number of pixels — for example 1080p versus 720p. If a clip will only ever be viewed on a phone, a slightly lower resolution can cut size dramatically with little visible loss. If it needs to look sharp on a large screen, keep the resolution high and lean on bitrate instead.",
        ],
      },
      { type: "h3", text: "Codec" },
      {
        type: "p",
        content: [
          "A codec is the method used to compress the video. Modern codecs squeeze more quality into fewer bytes, which is why the same clip can be smaller in one format than another without looking worse.",
        ],
      },
      { type: "h2", text: "How to compress without obvious quality loss" },
      {
        type: "ul",
        items: [
          "Lower the bitrate gradually and check the result — small reductions are often invisible.",
          "Match the resolution to where the video will be watched.",
          "Keep your original file as a backup before exporting a compressed copy.",
          "Trim out parts you do not need; fewer seconds means a smaller file.",
        ],
      },
      {
        type: "p",
        content: [
          "That last tip is worth repeating: removing footage you will not use is the easiest win of all. A quick pass with a ",
          { text: "video trimmer", href: "/tools/video-trimmer" },
          " before compressing can shave off a surprising amount.",
        ],
      },
      { type: "h2", text: "Step-by-step with QuickVideoTools" },
      { type: "h3", text: "1. Add your video" },
      {
        type: "p",
        content: [
          "Upload a file you own or paste a direct public link you are permitted to use.",
        ],
      },
      { type: "h3", text: "2. Pick a compression level" },
      {
        type: "p",
        content: [
          "Choose a balance between smaller size and higher quality. Sensible presets take the guesswork out of bitrate and resolution.",
        ],
      },
      { type: "h3", text: "3. Save the smaller file" },
      {
        type: "p",
        content: [
          "Export the compressed copy and check it looks right before you share it.",
        ],
      },
      {
        type: "p",
        content: [
          "As with our other tools, the compressor's in-browser processing is being prepared and is not functional yet. You can preview the interface today, and the feature will arrive in a later update.",
        ],
      },
      { type: "h2", text: "Related adjustments" },
      {
        type: "p",
        content: [
          "Compression pairs well with reframing. If you also need a different shape for reels or feeds, a ",
          { text: "video resizer", href: "/tools/video-resizer" },
          " changes dimensions, while a ",
          { text: "MOV to MP4 converter", href: "/tools/mov-to-mp4" },
          " helps when you need a more widely compatible format.",
        ],
      },
      { type: "h2", text: "Responsible use" },
      {
        type: "p",
        content: [
          "Compress only the videos you own or have permission to process. QuickVideoTools does not support private, paid, login-protected, DRM-protected, or unauthorized copyrighted media.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I really compress without any quality loss?",
        answer:
          "There is always some trade-off, but small, careful reductions are often invisible. The goal is the smallest file that still looks great for its purpose.",
      },
      {
        question: "Is the video compressor working yet?",
        answer:
          "Not yet. The interface is a preview while in-browser processing is being prepared for a later update.",
      },
      RESPONSIBLE_FAQ,
    ],
    relatedTools: ["video-compressor", "video-resizer", "mov-to-mp4"],
    relatedArticles: [
      "how-to-trim-video-online",
      "how-to-convert-mp4-to-mp3-online",
    ],
    metaTitle: "How to Compress Video Without Losing Quality — Guide",
    metaDescription:
      "A plain-language guide to bitrate, resolution, and codecs so you can compress your own videos online while keeping them clear. From QuickVideoTools.",
  },
  {
    slug: "how-to-trim-video-online",
    title: "How to Trim a Video Online (Without Overcomplicating It)",
    h1: "How to Trim a Video Online",
    excerpt:
      "Cutting the start, end, or middle of a clip is the fastest way to make it better. Here is how to trim cleanly and what to do next.",
    category: "Guides",
    readTime: "6 min read",
    date: "2026-05-24",
    intro: [
      [
        "Trimming is the most underrated edit there is. Before you think about effects or music, simply removing the slow start, the long pause, and the fumbled ending will make almost any clip feel sharper and more professional.",
      ],
      [
        "This guide covers when to trim, how to do it well, and how the ",
        { text: "video trimmer", href: "/tools/video-trimmer" },
        " from QuickVideoTools fits in.",
      ],
    ],
    body: [
      { type: "h2", text: "What trimming actually does" },
      {
        type: "p",
        content: [
          "Trimming sets a new start and end point for your video, keeping the section in between and discarding the rest. Some tools also let you remove a chunk from the middle. It is a quick, low-risk edit because you are not changing the footage itself — just choosing how much of it to keep.",
        ],
      },
      { type: "h2", text: "When should you trim?" },
      {
        type: "ul",
        items: [
          "Cut the silent seconds before you start talking",
          "Remove a mistake or interruption in the middle",
          "Drop the awkward pause at the end after you stop",
          "Shorten a long recording into a focused highlight",
        ],
      },
      {
        type: "p",
        content: [
          "If your goal is a short, looping moment rather than a shorter video, consider turning the section into an animation with an ",
          { text: "MP4 to GIF converter", href: "/tools/mp4-to-gif" },
          " instead.",
        ],
      },
      { type: "h2", text: "How to trim a video, step by step" },
      { type: "h3", text: "1. Add your video" },
      {
        type: "p",
        content: [
          "Upload a clip you own or paste a direct public link you are allowed to use.",
        ],
      },
      { type: "h3", text: "2. Set your start and end points" },
      {
        type: "p",
        content: [
          "Choose where the clip should begin and end. Give yourself a small buffer on each side so the cut does not feel abrupt, then tighten it up.",
        ],
      },
      { type: "h3", text: "3. Export the trimmed clip" },
      {
        type: "p",
        content: [
          "Save just the section you kept. That is all there is to it.",
        ],
      },
      {
        type: "p",
        content: [
          "To be clear about status: the trimmer's in-browser processing is being prepared, so it is not functional yet. The interface is ready to preview, and trimming will switch on in a later update.",
        ],
      },
      { type: "h2", text: "Trimming tips that make a difference" },
      {
        type: "ul",
        items: [
          "Cut on natural pauses so the edit feels smooth.",
          "Lead with your strongest moment — attention fades fast.",
          "Keep a copy of the full original in case you want a different cut later.",
        ],
      },
      {
        type: "p",
        content: [
          "Trimming also pairs nicely with other quick edits. Once your clip is the right length, an ",
          { text: "audio cutter", href: "/tools/audio-cutter" },
          " can tidy the sound, and a ",
          { text: "video compressor", href: "/tools/video-compressor" },
          " can make the final file easier to share.",
        ],
      },
      { type: "h2", text: "Responsible use" },
      {
        type: "p",
        content: [
          "Trim only videos you own or have permission to edit. QuickVideoTools does not support private, paid, login-protected, DRM-protected, or unauthorized copyrighted media.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does trimming reduce the quality of my video?",
        answer:
          "Trimming changes the length, not the footage you keep. The tool is being built to keep the kept section looking like your original.",
      },
      {
        question: "Is the video trimmer available yet?",
        answer:
          "Not yet. You can preview the interface now; in-browser trimming is being prepared for a later update.",
      },
      RESPONSIBLE_FAQ,
    ],
    relatedTools: ["video-trimmer", "mp4-to-gif", "audio-cutter"],
    relatedArticles: [
      "how-to-compress-video-without-losing-quality",
      "how-to-convert-mp4-to-mp3-online",
    ],
    metaTitle: "How to Trim a Video Online — Quick, Clean Guide",
    metaDescription:
      "Learn how to trim your own videos online: when to cut, how to set clean start and end points, and what to do next. A guide from QuickVideoTools.",
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function relatedArticlesFor(article: Article): Article[] {
  return article.relatedArticles
    .map((slug) => getArticle(slug))
    .filter((a): a is Article => Boolean(a));
}
