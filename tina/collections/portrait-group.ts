import type { Collection } from "tinacms";

export const PortraitGroupCollection: Collection = {
  name: "portraitGroup",
  label: "Portrait groups",
  path: "src/content/portrait-group",
  format: "json",
  ui: {
    filename: {
      slugify: (values) =>
        `${values?.name || "group"}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") || "group",
    },
  },
  defaultItem: {
    name: "New group",
  },
  fields: [
    {
      name: "name",
      label: "Group name",
      type: "string",
      required: true,
      isTitle: true,
      description: "A name for you, such as “Osaka trip”. Visitors do not see this name.",
    },
    {
      name: "location",
      label: "Location",
      type: "string",
      description:
        "Used for every portrait in this group, unless a portrait has its own location. Example: Osaka, Japan.",
    },
    {
      name: "date",
      label: "Date",
      type: "datetime",
      description:
        "Used for every portrait in this group, unless a portrait has its own date.",
      ui: { dateFormat: "MMM DD, YYYY" },
    },
  ],
};
