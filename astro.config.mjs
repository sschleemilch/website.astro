import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://sebastian-schleemilch.de",
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Elektron",
      cssVariable: "--font-pixel",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/elektron.ttf"],
            weight: "normal",
            style: "normal",
          },
        ],
      },
    },
  ],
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
