// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: "https://zando.dev",
  // Emit /projects/rotations.html (not /projects/rotations/index.html) so the
  // nginx try_files rule can resolve clean URLs.
  build: {
    format: "file",
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],
});
