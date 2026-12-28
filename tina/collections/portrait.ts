import type { Collection } from "tinacms";

export const PortraitCollection: Collection = {
  name: "portrait",
  label: "Portraits",
  path: "src/content/portrait",
  format: "json",
  ui: {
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
      description: "Used in the editor and as the image description if you leave that blank. Visitors do not see titles on the gallery.",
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
    {
      name: "group",
      label: "Portrait group",
      type: "reference",
      collections: ["portraitGroup"],
      description:
        "Optional. Put several portraits in one group to set their location and date together. A date or location on this portrait overrides the group.",
    },
    {
      name: "date",
      label: "Date override",
      type: "datetime",
      description:
        "Leave empty to use the group date, or the date stored in the photo. The gallery shows the newest portraits first.",
      ui: { dateFormat: "MMM DD, YYYY" },
    },
    {
      name: "location",
      label: "Location override",
      type: "string",
      description:
        "Leave empty to use the group location, or the place stored in the photo. Example: Portland, Oregon.",
    },
  ],
};
