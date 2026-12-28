import type { Collection } from "tinacms";

export const HomeCollection: Collection = {
  name: "home",
  label: "Home",
  path: "src/content/home",
  format: "json",
  match: { include: "home" },
  ui: {
    global: true,
    allowedActions: { create: false, delete: false },
    router: () => "/",
  },
  fields: [
    {
      name: "seoTitle",
      label: "Browser title",
      type: "string",
      required: true,
      description: "Shown in the browser tab. Visitors see the greeting on the page itself.",
    },
    {
      name: "greeting",
      label: "Greeting",
      type: "string",
      required: true,
      description: "The first line of the introduction, for example “Hey there!”",
    },
    {
      name: "intro",
      label: "Introduction",
      type: "string",
      required: true,
      ui: { component: "textarea" },
      description: "A short introduction. This sits beside your self-portrait.",
    },
    {
      name: "portrait",
      label: "Self-portrait",
      type: "image",
      description:
        "Your illustration beside the introduction. A still image, GIF, or animated WebP all work. It is not cropped.",
    },
    {
      name: "portraitAlt",
      label: "Self-portrait description",
      type: "string",
      description: "A short description of the illustration, for people who cannot see it.",
    },
    {
      name: "portraitAnimation",
      label: "Animated self-portrait (optional)",
      type: "string",
      description:
        "Optional. Upload a WebM, animated WebP, GIF, or Lottie JSON in the Media Manager, then paste its path here, for example /wave.webm. If this is set, it replaces the still image. Keep the still image as the fallback.",
    },
    {
      name: "portraitAnimationFallback",
      label: "Safari animation fallback (optional)",
      type: "string",
      description:
        "Optional. Safari cannot play transparent WebM. Upload an HEVC video with transparency, or an animated WebP, and paste its path here.",
    },
    {
      name: "contactButtonLabel",
      label: "Intro button text",
      type: "string",
      description: "Button inside the speech bubble. It links to the Contact page.",
    },
    {
      name: "contactHeading",
      label: "Contact area heading",
      type: "string",
      description: "The large heading near the bottom of the home page, for example “Let’s get in touch!”",
    },
    {
      name: "contactText",
      label: "Contact area text",
      type: "string",
      ui: { component: "textarea" },
      description: "A few lines under the contact heading. Separate paragraphs with a blank line.",
    },
    {
      name: "contactIllustration",
      label: "Contact area illustration",
      type: "image",
      description: "Drawing on the left of the contact area. A placeholder is there until you upload yours.",
    },
    {
      name: "contactIllustrationAlt",
      label: "Contact illustration description",
      type: "string",
    },
    {
      name: "contactAreaButtonLabel",
      label: "Contact area button text",
      type: "string",
    },
    {
      name: "instagramHeading",
      label: "Instagram section heading",
      type: "string",
      description: "Heading above the Instagram posts. The section stays hidden until a feed is connected.",
    },
    {
      name: "instagramFeedId",
      label: "Behold feed ID",
      type: "string",
      description:
        "From behold.so: open your feed, click Embed code, and copy only the feed-id value. Leave this and the embed code empty to hide the Instagram section.",
    },
    {
      name: "instagramEmbed",
      label: "Or paste the full embed code",
      type: "string",
      ui: { component: "textarea" },
      description:
        "Optional. If you paste the full Behold embed code, the feed ID is read from it. Leave both fields empty to hide Instagram.",
    },
  ],
};
