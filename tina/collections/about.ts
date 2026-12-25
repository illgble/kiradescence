import type { Collection } from "tinacms";

export const AboutCollection: Collection = {
  name: "about",
  label: "About",
  path: "src/content/about",
  format: "json",
  match: { include: "about" },
  ui: {
    global: true,
    allowedActions: { create: false, delete: false },
    router: () => "/about",
  },
  fields: [
    {
      name: "seoTitle",
      label: "Browser title",
      type: "string",
      required: true,
    },
    {
      name: "heading",
      label: "Page heading",
      type: "string",
      required: true,
    },
    {
      name: "body",
      label: "About text",
      type: "string",
      required: true,
      ui: { component: "textarea" },
      description: "Your longer introduction. Separate paragraphs with a blank line.",
    },
    {
      name: "image",
      label: "Photo or illustration",
      type: "image",
      description: "Shown beside the about text. It is not cropped.",
    },
    {
      name: "imageAlt",
      label: "Image description",
      type: "string",
    },
  ],
};
