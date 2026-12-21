// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://nv-mont-site.madebymm.workers.dev",
  integrations: [sitemap()],
});
