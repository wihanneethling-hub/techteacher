import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://thetechteacher.co.za",
  trailingSlash: "always",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return pathname !== "/about/" && pathname !== "/search/";
      }
    })
  ],
  markdown: {
    shikiConfig: {
      theme: "github-light"
    }
  }
});
