import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/unifi-protect-timeline-card.ts"),
      formats: ["es"],
      fileName: () => "unifi-protect-timeline-card.js",
    },
    outDir: path.resolve(
      __dirname,
      "../custom_components/unifi_protect_timeline/www"
    ),
    emptyOutDir: true,
    sourcemap: false,
    minify: "esbuild",
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
