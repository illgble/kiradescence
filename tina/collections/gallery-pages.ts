import type { Collection } from "tinacms";

export const PortraitPageCollection: Collection = {
  name: "portraitPage",
  label: "Portraits page",
  path: "src/content/portrait-page",
  format: "json",
  match: { include: "portrait" },
  ui: {
    global: true,
    allowedActions: { create: false, delete: false },
    router: () => "/portraits",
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
      description: "A short note above the portrait gallery. The portraits themselves are under Portraits.",
    },
    {
      name: "illustration",
      label: "Illustration",
      type: "image",
      description: "Shown at the top of the Portraits page. A placeholder is there until you upload your drawing.",
    },
    {
      name: "illustrationAlt",
      label: "Illustration description",
      type: "string",
    },
    {
      name: "contactButtonLabel",
      label: "Contact button text",
      type: "string",
      description: "The button links to the Contact page.",
    },
  ],
};

export const WorksPageCollection: Collection = {
  name: "worksPage",
  label: "Works page",
  path: "src/content/works-page",
  format: "json",
  match: { include: "works" },
  ui: {
    global: true,
    allowedActions: { create: false, delete: false },
    router: () => "/works",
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
      description: "A short note above the projects. The projects themselves are under Projects.",
    },
  ],
};
