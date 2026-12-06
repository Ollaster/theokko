import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://theokko.ca",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en-CA", fr: "fr-CA" } },
    }),
  ],
});
