import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import analyzer from "vite-bundle-analyzer";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import fs from "node:fs/promises";
import path from "node:path";

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    tsConfigPaths({
      projects: ["./tsconfig.json"],
    }),
    tanstackStart({
      target: "cloudflare-module",
    }),

    // quick hack to make the bundle analyzer work with tanstack start multi-environment build
    analyzer({
      analyzerMode: "static",
      openAnalyzer: false,
    }),
    {
      name: "move-stats",
      applyToEnvironment(e) {
        return e.name === "ssr";
      },
      buildStart: () => {
        fs.rename(
          path.join(process.cwd(), "dist/stats.html"),
          path.join(process.cwd(), "dist/stats.client.html")
        );
      },
    },
  ],
});
