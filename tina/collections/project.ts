import type { Collection } from "tinacms";

export const ProjectCollection: Collection = {
  name: "project",
  label: "Projects",
  path: "src/content/project",
  format: "json",
  ui: {
    router: () => "/works",
    filename: {
      slugify: (values) =>
        `${values?.name || "project"}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") || "project",
    },
  },
  defaultItem: {
    name: "New project",
    description: "Placeholder — describe this commission.",
  },
  fields: [
    {
      name: "name",
      label: "Project name",
      type: "string",
      required: true,
      isTitle: true,
    },
    {
      name: "description",
      label: "Description",
      type: "string",
      ui: { component: "textarea" },
    },
    {
      name: "date",
      label: "Date",
      type: "datetime",
      description: "Used to order projects, newest first.",
      ui: { dateFormat: "MMM DD, YYYY" },
    },
    {
      name: "images",
      label: "Images",
      type: "object",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.title || "Image" }),
      },
      fields: [
        {
          name: "image",
          label: "Image",
          type: "image",
          required: true,
        },
        {
          name: "title",
          label: "Title",
          type: "string",
          required: true,
        },
        {
          name: "date",
          label: "Date",
          type: "datetime",
          ui: { dateFormat: "MMM DD, YYYY" },
        },
        {
          name: "alt",
          label: "Image description",
          type: "string",
        },
      ],
    },
  ],
};
