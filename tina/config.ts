import { defineConfig } from "tinacms";
import { AboutCollection } from "./collections/about";
import { ContactCollection } from "./collections/contact";
import { PortraitPageCollection, WorksPageCollection } from "./collections/gallery-pages";
import { GlobalConfigCollection } from "./collections/global-config";
import { HomeCollection } from "./collections/home";
import { PortraitCollection } from "./collections/portrait";
import { PortraitGroupCollection } from "./collections/portrait-group";
import { ProjectCollection } from "./collections/project";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.WORKERS_CI_BRANCH || // Cloudflare Workers Builds
  process.env.CF_PAGES_BRANCH || // Cloudflare Pages
  process.env.HEAD || // Netlify
  "main";

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      GlobalConfigCollection,
      HomeCollection,
      PortraitPageCollection,
      PortraitGroupCollection,
      PortraitCollection,
      WorksPageCollection,
      ProjectCollection,
      AboutCollection,
      ContactCollection,
    ],
  },
});
