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
      description: "Your illustration, shown beside the introduction. It is not cropped.",
    },
    {
      name: "portraitAlt",
      label: "Self-portrait description",
      type: "string",
      description: "A short description of the illustration, for people who cannot see it.",
    },
    {
      name: "aboutLinkLabel",
      label: "About link text",
      type: "string",
      description: "Link under the introduction, for example “More about me”.",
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
