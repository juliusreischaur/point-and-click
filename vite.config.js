import { defineConfig } from "vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  // GitHub Pages serves this repo at /point-and-click/
  base: "/point-and-click/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        inspector: resolve(root, "inspector.html"),
      },
    },
  },
});
