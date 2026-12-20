import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://sebastian-schleemilch.de",
  markdown: {
    shikiConfig: {
      themes: {
        light: "rose-pine-dawn",
        dark: "rose-pine",
      },
      defaultColor: "light-dark()",
      wrap: true,
    },
  },
  integrations: [sitemap(), icon()],
});
