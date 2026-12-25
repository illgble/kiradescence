import type { Collection } from "tinacms";

export const ContactCollection: Collection = {
  name: "contact",
  label: "Contact",
  path: "src/content/contact",
  format: "json",
  match: { include: "contact" },
  ui: {
    global: true,
    allowedActions: { create: false, delete: false },
    router: () => "/contact",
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
      name: "intro",
      label: "Introduction",
      type: "string",
      ui: { component: "textarea" },
    },
    {
      name: "email",
      label: "Email",
      type: "string",
      required: true,
      description: "Visitors can click this to open their email app.",
    },
    {
      name: "socialLinks",
      label: "Social links",
      type: "object",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.label || "Social link" }),
      },
      fields: [
        {
          name: "label",
          label: "Name",
          type: "string",
          required: true,
          description: "For example Instagram, TikTok, or YouTube.",
        },
        {
          name: "url",
          label: "Link",
          type: "string",
          required: true,
          description: "The full address, starting with https://",
        },
      ],
    },
    {
      name: "commissionHeading",
      label: "Commission heading",
      type: "string",
    },
    {
      name: "commissionInfo",
      label: "Commission information",
      type: "string",
      ui: { component: "textarea" },
      description: "Prices, what you offer, timing, and how to ask. Separate paragraphs with a blank line.",
    },
  ],
};
