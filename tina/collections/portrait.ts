import type { Collection } from "tinacms";

export const PortraitCollection: Collection = {
  name: "portrait",
  label: "Portraits",
  path: "src/content/portrait",
  format: "json",
  ui: {
    router: () => "/portrait",
    filename: {
      slugify: (values) =>
        `${values?.title || "portrait"}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") || "portrait",
    },
  },
  defaultItem: {
    title: "Untitled portrait",
    alt: "Placeholder — replace with your portrait",
  },
  fields: [
    {
      name: "title",
      label: "Title",
      type: "string",
      required: true,
      isTitle: true,
    },
    {
      name: "date",
      label: "Date",
      type: "datetime",
      required: true,
      description: "The gallery shows the newest portraits first.",
      ui: { dateFormat: "MMM DD, YYYY" },
    },
    {
      name: "image",
      label: "Image",
      type: "image",
      required: true,
      description: "The full artwork is shown. It is not cropped.",
    },
    {
      name: "alt",
      label: "Image description",
      type: "string",
      description: "A short description for people who cannot see the image.",
    },
  ],
};
