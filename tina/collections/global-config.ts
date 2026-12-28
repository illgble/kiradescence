import type { Collection } from "tinacms";

export const GlobalConfigCollection: Collection = {
  name: "config",
  label: "Site settings",
  path: "src/content/config",
  format: "json",
  match: { include: "config" },
  ui: {
    global: true,
    allowedActions: { create: false, delete: false },
  },
  fields: [
    {
      name: "siteName",
      label: "Site name",
      type: "string",
      required: true,
      description: "Shown in the header and used as the default browser title.",
    },
    {
      name: "siteDescription",
      label: "Site description",
      type: "string",
      required: true,
      ui: { component: "textarea" },
      description: "Short description for search results and link previews.",
    },
    {
      name: "ownerName",
      label: "Your name",
      type: "string",
      required: true,
      description: "Shown in the footer.",
    },
    {
      name: "favicon",
      label: "Browser tab icon",
      type: "image",
      description:
        "The small icon in the browser tab. A square image works best. Upload one of your illustrations, or replace public/favicon.svg.",
    },
    {
      name: "copyrightName",
      label: "Copyright name",
      type: "string",
      description: "Shown in the footer after the copyright mark.",
    },
    {
      name: "copyrightYear",
      label: "Copyright year",
      type: "string",
      description: "Shown in the footer, for example 2026.",
    },
  ],
};
