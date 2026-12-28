import { defineConfig, loadEnv } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// ReactPress ("CRA Production" deployment mode) does NOT read index.html. On the
// target WordPress page it looks for build/asset-manifest.json and enqueues every
// file listed in its `entrypoints` array (paths relative to the build folder).
// Vite doesn't produce this file, so we emit a CRA-compatible manifest ourselves.
function reactPressManifest(): Plugin {
  return {
    name: "reactpress-asset-manifest",
    apply: "build",
    generateBundle(_options, bundle) {
      const entrypoints: string[] = [];
      const files: Record<string, string> = {};

      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type === "chunk" && chunk.isEntry) {
          // Entry CSS should be listed before the JS.
          const importedCss = chunk.viteMetadata?.importedCss ?? new Set<string>();
          for (const css of importedCss) {
            if (!entrypoints.includes(css)) entrypoints.push(css);
            files["main.css"] = css;
          }
          entrypoints.push(fileName);
          files["main.js"] = fileName;
        }
      }

      // Do not add breakout.js here. ReactPress only executes the first JS
      // entrypoint as a <script type="module"> and modulepreloads the rest, so
      // a second JS file would prevent the React app from ever mounting.

      this.emitFile({
        type: "asset",
        fileName: "asset-manifest.json",
        source: JSON.stringify({ files, entrypoints }, null, 2),
      });
    },
  };
}

// https://vite.dev/config/
//
// `base` controls the public path where all built assets (JS/CSS/images) are
// served from. For local dev this is "/". For a ReactPress deployment the build
// folder lives in a deeply nested WordPress directory, e.g.
//   /wp-content/reactpress/apps/admissions-2026/build/
// Set the VITE_BASE_PATH env var (see .env.production) so every asset — including
// files served from /public — resolves correctly no matter how deep the build is.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    // Vercel serves the app from the domain root. ReactPress serves it from the
    // nested WordPress build path in .env.production.
    base: process.env.VERCEL ? "/" : env.VITE_BASE_PATH || "/",
    plugins: [react(), tailwindcss(), reactPressManifest()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    build: {
      outDir: "build",
      assetsDir: "assets",
      emptyOutDir: true,
    },
  };
});
